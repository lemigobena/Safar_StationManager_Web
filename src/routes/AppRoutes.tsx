import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
  fetchFlaggedDepartures,
  fetchPendingDepartures,
  submitFlagCorrection,
} from '../api/approvals.api';
import { getStoredSession, loginStationManager, logoutStationManager } from '../api/auth.api';
import { ApiClientError } from '../api/client';
import {
  createOperator,
  fetchDrivers,
  fetchOperators,
  fetchOverview,
  fetchVehicles,
  updateOperator,
  updateVehicleCapability,
  type OverviewResponse,
} from '../api/station.api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { LanguageProvider } from '../i18n/LanguageContext';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ApprovalsPage } from '../pages/ApprovalsPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DriversVehiclesPage } from '../pages/DriversVehiclesPage';
import { LoginPage } from '../pages/LoginPage';
import { OperatorsPage } from '../pages/OperatorsPage';
import { ReportsPage } from '../pages/ReportsPage';
import type {
  CapabilityStatus,
  CorrectionReasonCode,
  FlaggedDeparture,
  OperatorAccount,
  PendingDeparture,
  StationDriver,
  StationManagerUser,
  StationVehicle,
} from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<StationManagerUser | null>(() => getStoredSession());
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [operators, setOperators] = useState<OperatorAccount[]>([]);
  const [drivers, setDrivers] = useState<StationDriver[]>([]);
  const [vehicles, setVehicles] = useState<StationVehicle[]>([]);
  const [pendingDepartures, setPendingDepartures] = useState<PendingDeparture[]>([]);
  const [flagged, setFlagged] = useState<FlaggedDeparture[]>([]);
  const [loadError, setLoadError] = useState('');

  const handleLogout = useCallback(() => {
    logoutStationManager();
    setUser(null);
    setOverview(null);
    setOperators([]);
    setDrivers([]);
    setVehicles([]);
    setPendingDepartures([]);
    setFlagged([]);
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
      fetchFlaggedDepartures(),
      fetchPendingDepartures(user.stationId),
    ])
      .then(([ov, ops, drvs, vehs, flgs, pend]) => {
        if (cancelled) return;
        setLoadError('');
        setOverview(ov);
        setOperators(ops);
        setDrivers(drvs);
        setVehicles(vehs);
        setFlagged(flgs);
        setPendingDepartures(pend);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof ApiClientError && err.status === 401) {
          handleLogout();
          return;
        }
        setLoadError(err instanceof Error ? err.message : 'Unable to load station data.');
      });
    return () => {
      cancelled = true;
    };
  }, [user, handleLogout]);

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
  };

  const handleToggleOperatorStatus = async (id: string, isActive: boolean, reason?: string) => {
    const updated = await updateOperator(id, {
      isActive,
      ...(reason ? { suspendedReason: reason } : {}),
    });
    setOperators((prev) => prev.map((o) => (o.id === id ? updated : o)));
  };

  const handleUpdateVehicle = async (id: string, capabilityStatus: CapabilityStatus, notes?: string) => {
    const updated = await updateVehicleCapability(id, capabilityStatus, notes);
    setVehicles((prev) => prev.map((v) => (v.id === id ? updated : v)));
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
    if (user) {
      void fetchOverview().then(setOverview).catch(() => undefined);
    }
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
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
                <>
                  {loadError && (
                    <div className="login-error" role="alert">
                      {loadError}
                    </div>
                  )}
                  <DashboardPage overview={overview} flagged={flagged} />
                </>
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
            <Route
              path="approvals"
              element={
                <ApprovalsPage
                  pending={pendingDepartures}
                  flagged={flagged}
                  onUpdateFlag={handleUpdateFlag}
                />
              }
            />
            <Route path="reports" element={<ReportsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
