import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { fetchFlaggedDepartures, submitFlagCorrection } from '../api/approvals.api';
import { getStoredSession, loginStationManager, logoutStationManager } from '../api/auth.api';
import { ApiClientError } from '../api/client';
import {
  changeManagerPassword,
  createOperator,
  createTariff,
  fetchAuditLogs,
  fetchOperators,
  fetchOverview,
  fetchTariffs,
  fetchTrips,
  fetchVehicles,
  removeOperator,
  resetOperatorPassword,
  updateOperator,
  updateTariff,
  type OverviewResponse,
} from '../api/station.api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { LanguageProvider } from '../i18n/LanguageContext';
import { useLanguage } from '../i18n/useLanguage';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ApprovalsPage } from '../pages/ApprovalsPage';
import { AuditTrailPage } from '../pages/AuditTrailPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DeparturesPage } from '../pages/DeparturesPage';
import { LoginPage } from '../pages/LoginPage';
import { OperatorsPage } from '../pages/OperatorsPage';
import { ReportsPage } from '../pages/ReportsPage';
import { TariffsPage } from '../pages/TariffsPage';
import { VehiclesPage } from '../pages/VehiclesPage';
import type {
  AuditLogEntry,
  CorrectionReasonCode,
  FlaggedDeparture,
  Language,
  OperatorAccount,
  RouteTariff,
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

function StationErrorView({ onRetry }: { onRetry: () => void }) {
  const { t } = useLanguage();
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.errorState.title}</h1>
          <p className="page-subtitle">{t.errorState.subtitle}</p>
        </div>
      </div>
      <div className="state-card">
        <div className="state-card-title">{t.errorState.cardTitle}</div>
        <div className="state-card-text">{t.errorState.cardText}</div>
        <div className="state-card-actions">
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            {t.errorState.retry}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppRoutes() {
  const [user, setUser] = useState<StationManagerUser | null>(() => getStoredSession());
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [operators, setOperators] = useState<OperatorAccount[]>([]);
  const [vehicles, setVehicles] = useState<StationVehicle[]>([]);
  const [trips, setTrips] = useState<StationTrip[]>([]);
  const [flagged, setFlagged] = useState<FlaggedDeparture[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [tariffs, setTariffs] = useState<RouteTariff[]>([]);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const handleLogout = useCallback(() => {
    logoutStationManager();
    setUser(null);
    setOverview(null);
    setOperators([]);
    setVehicles([]);
    setTrips([]);
    setFlagged([]);
    setAuditLogs([]);
    setTariffs([]);
    setLoadError('');
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    Promise.all([
      fetchOverview(),
      fetchOperators(),
      fetchVehicles(),
      fetchTrips(user.stationId),
      fetchFlaggedDepartures(),
      fetchAuditLogs(),
      fetchTariffs(),
    ])
      .then(([ov, ops, vehs, trps, flgs, logs, trfs]) => {
        if (cancelled) return;
        setLoadError('');
        setOverview(ov);
        setOperators(ops);
        setVehicles(vehs);
        setTrips(trps);
        setFlagged(flgs);
        setAuditLogs(logs);
        setTariffs(trfs);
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

  const handleAddOperator = async (op: {
    name: string;
    email: string;
    phone: string;
    preferredLanguage?: Language;
    password?: string;
  }) => {
    const created = await createOperator(op);
    setOperators((prev) => [created, ...prev]);
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleUpdateOperator = async (
    id: string,
    input: {
      name?: string;
      phone?: string;
      preferredLanguage?: Language;
      isActive?: boolean;
      suspendedReason?: string;
    },
  ) => {
    const updated = await updateOperator(id, input);
    setOperators((prev) => prev.map((o) => (o.id === id ? updated : o)));
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleResetOperatorPassword = async (id: string, newPassword: string) => {
    await resetOperatorPassword(id, newPassword);
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleRemoveOperator = async (id: string) => {
    await removeOperator(id);
    setOperators((prev) => prev.filter((o) => o.id !== id));
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleAddTariff = async (input: {
    destination: string;
    stops: number;
    officialFareEtb: number;
    reason?: string;
  }) => {
    const created = await createTariff(input);
    setTariffs((prev) => [created, ...prev]);
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleUpdateTariff = async (
    routeId: string,
    input: {
      officialFareEtb?: number;
      stops?: number;
      isActive?: boolean;
      reason?: string;
    },
  ) => {
    const updated = await updateTariff(routeId, input);
    setTariffs((prev) => prev.map((t) => (t.id === routeId ? updated : t)));
    void fetchAuditLogs().then(setAuditLogs).catch(() => undefined);
  };

  const handleChangeManagerPassword = async (currentPassword: string, newPassword: string) => {
    await changeManagerPassword(currentPassword, newPassword);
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
                  onChangePassword={handleChangeManagerPassword}
                  onLogout={handleLogout}
                />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={
                loadError ? (
                  <StationErrorView
                    onRetry={() => {
                      setLoadError('');
                      setRetryCount((c) => c + 1);
                    }}
                  />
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
                  onUpdate={handleUpdateOperator}
                  onResetPassword={handleResetOperatorPassword}
                  onRemove={handleRemoveOperator}
                />
              }
            />
            <Route path="users" element={<Navigate to="/operators" replace />} />
            <Route path="drivers" element={<Navigate to="/vehicles" replace />} />
            <Route path="vehicles" element={<VehiclesPage vehicles={vehicles} />} />
            <Route
              path="tariffs"
              element={
                <TariffsPage
                  tariffs={tariffs}
                  onAddTariff={handleAddTariff}
                  onUpdateTariff={handleUpdateTariff}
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
