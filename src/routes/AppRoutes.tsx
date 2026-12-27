import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { fetchFlaggedDepartures, submitFlagCorrection } from '../api/approvals.api';
import { getStoredSession, loginStationManager, logoutStationManager } from '../api/auth.api';
import { ApiClientError } from '../api/client';
import {
  createOperator,
  fetchAuditLogs,
  fetchDrivers,
  fetchOperators,
  fetchOverview,
  fetchTrips,
  fetchVehicles,
  updateOperator,
  updateVehicleCapability,
  type OverviewResponse,
} from '../api/station.api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { LanguageProvider } from '../i18n/LanguageContext';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ApprovalsPage } from '../pages/ApprovalsPage';
import { AuditTrailPage } from '../pages/AuditTrailPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DeparturesPage } from '../pages/DeparturesPage';
import { DriversVehiclesPage } from '../pages/DriversVehiclesPage';
import { LoginPage } from '../pages/LoginPage';
import { OperatorsPage } from '../pages/OperatorsPage';
import { ReportsPage } from '../pages/ReportsPage';
import type {
  AuditLogEntry,
  CapabilityStatus,
  CorrectionReasonCode,
  FlaggedDeparture,
  OperatorAccount,
  StationDriver,
  StationManagerUser,
  StationTrip,
  StationVehicle,
} from '../types';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  const [user, setUser] = useState<StationManagerUser | null>(() => getStoredSession());
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [operators, setOperators] = useState<OperatorAccount[]>([]);
  const [drivers, setDrivers] = useState<StationDriver[]>([]);
  const [vehicles, setVehicles] = useState<StationVehicle[]>([]);
  const [trips, setTrips] = useState<StationTrip[]>([]);
  const [flagged, setFlagged] = useState<FlaggedDeparture[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const handleLogout = useCallback(() => {
    logoutStationManager();
    setUser(null);
    setOverview(null);
    setOperators([]);
    setDrivers([]);
    setVehicles([]);
    setTrips([]);
    setFlagged([]);
    setAuditLogs([]);
    setLoadError('');
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    Promise.all([
      fetchOverview(),
      fetchOperators(),
      fetchDrivers(),
      fetchVehicles(),
      fetchTrips(user.stationId),
      fetchFlaggedDepartures(),
      fetchAuditLogs(),
    ])
      .then(([ov, ops, drvs, vehs, trps, flgs, logs]) => {
        if (cancelled) return;
        setLoadError('');
        setOverview(ov);
        setOperators(ops);
        setDrivers(drvs);
        setVehicles(vehs);
        setTrips(trps);
        setFlagged(flgs);
        setAuditLogs(logs);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof ApiClientError && err.status === 401) {
          handleLogout();
          return;
        }
        setLoadError(err instanceof Error ? err.message : "We couldn't load station data.");
      });
    return () => {
      cancelled = true;
    };
  }, [user, retryCount, handleLogout]);

  const openFlagsCount = flagged.filter(
    (f) => (f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open')) === 'open',
  ).length;

  const handleLogin = async (email: string, password: string, remember: boolean) => {
    const loggedIn = await loginStationManager(email, password, remember);
    setUser(loggedIn);
  };

  const handleAddOperator = async (op: Omit<OperatorAccount, 'id' | 'isActive' | 'suspendedReason'>) => {
    const created = await createOperator(op);
    setOperators((prev) => [created, ...prev]);
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleToggleOperatorStatus = async (id: string, isActive: boolean, reason?: string) => {
    const updated = await updateOperator(id, {
      isActive,
      ...(reason ? { suspendedReason: reason } : {}),
    });
    setOperators((prev) => prev.map((o) => (o.id === id ? updated : o)));
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleUpdateVehicle = async (id: string, capabilityStatus: CapabilityStatus, notes?: string) => {
    const updated = await updateVehicleCapability(id, capabilityStatus, notes);
    setVehicles((prev) => prev.map((v) => (v.id === id ? updated : v)));
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleUpdateFlag = async (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => {
    const saved = await submitFlagCorrection(id, { outcome, reasonCode, note });
    setFlagged((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              resolved: true,
              resolutionStatus: saved.outcome,
              reasonCode: saved.reasonCode,
              correctionNote: saved.note,
              reviewedBy: saved.reviewedByName,
              reviewedAt: saved.reviewedAt,
            }
          : f,
      ),
    );
    void Promise.all([fetchOverview(), fetchAuditLogs()])
      .then(([ov, logs]) => {
        setOverview(ov);
        setAuditLogs(logs);
      })
      .catch(() => undefined);
  };

  const errorView = (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station oversight</h1>
          <p className="page-subtitle">Data could not be loaded</p>
        </div>
      </div>
      <div className="state-card">
        <div className="state-card-title">We couldn&apos;t load station data</div>
        <div className="state-card-text">Check your connection, then try again.</div>
        <div className="state-card-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setLoadError('');
              setRetryCount((c) => c + 1);
            }}
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />}
          />
          <Route
            path="/"
            element={
              <ProtectedRoute isAuthenticated={Boolean(user)}>
                <DashboardLayout
                  station={user?.station ?? ''}
                  managerName={user?.name ?? ''}
                  openFlagsCount={openFlagsCount}
                  onLogout={handleLogout}
                />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={
                loadError ? (
                  errorView
                ) : (
                  <DashboardPage
                    overview={overview}
                    trips={trips}
                    operators={operators}
                    flagged={flagged}
                  />
                )
              }
            />
            <Route
              path="operators"
              element={
                <OperatorsPage
                  operators={operators}
                  onAdd={handleAddOperator}
                  onToggleStatus={handleToggleOperatorStatus}
                />
              }
            />
            <Route
              path="drivers"
              element={
                <DriversVehiclesPage
                  drivers={drivers}
                  vehicles={vehicles}
                  onUpdateVehicleCapability={handleUpdateVehicle}
                />
              }
            />
            <Route path="departures" element={<DeparturesPage trips={trips} />} />
            <Route
              path="approvals"
              element={<ApprovalsPage flagged={flagged} onUpdateFlag={handleUpdateFlag} />}
            />
            <Route path="reports" element={<ReportsPage stationName={user?.station ?? ''} />} />
            <Route path="audit" element={<AuditTrailPage logs={auditLogs} />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
