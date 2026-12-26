import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { INITIAL_FLAGGED, INITIAL_PENDING_DEPARTURES } from '../api/approvals.api';
import { getStoredSession, loginStationManager, logoutStationManager } from '../api/auth.api';
import { INITIAL_OPERATORS, INITIAL_STATION_DRIVERS, INITIAL_VEHICLES } from '../api/station.api';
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
  FlaggedDeparture,
  OperatorAccount,
  PendingDeparture,
  StationDriver,
  StationManagerUser,
  StationVehicle,
} from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<StationManagerUser | null>(() => getStoredSession());
  const [operators, setOperators] = useState<OperatorAccount[]>(INITIAL_OPERATORS);
  const [drivers, setDrivers] = useState<StationDriver[]>(INITIAL_STATION_DRIVERS);
  const [vehicles, setVehicles] = useState<StationVehicle[]>(INITIAL_VEHICLES);
  const [pendingDepartures, setPendingDepartures] = useState<PendingDeparture[]>(INITIAL_PENDING_DEPARTURES);
  const [flagged, setFlagged] = useState<FlaggedDeparture[]>(INITIAL_FLAGGED);

  const openFlagsCount = flagged.filter(
    (f) => (f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open')) === 'open',
  ).length;

  const handleLogin = (email: string, remember: boolean) => {
    setUser(loginStationManager(email, remember));
  };

  const handleLogout = () => {
    logoutStationManager();
    setUser(null);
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
            <Route index element={<DashboardPage flagged={flagged} />} />
            <Route
              path="operators"
              element={
                <OperatorsPage
                  operators={operators}
                  onAdd={(op) => setOperators((p) => [{ ...op, id: `op-${Date.now()}`, isActive: true }, ...p])}
                  onToggleStatus={(id, isActive, reason) =>
                    setOperators((p) =>
                      p.map((o) =>
                        o.id === id
                          ? { ...o, isActive, suspendedReason: isActive ? undefined : reason }
                          : o,
                      ),
                    )
                  }
                  onDelete={(id) => setOperators((p) => p.filter((o) => o.id !== id))}
                />
              }
            />
            <Route
              path="drivers"
              element={
                <DriversVehiclesPage
                  drivers={drivers}
                  vehicles={vehicles}
                  onDeleteDriver={(id) => setDrivers((p) => p.filter((d) => d.id !== id))}
                  onUpdateVehicleCapability={(id, capabilityStatus, notes) => {
                    const today = new Date().toISOString().slice(0, 10);
                    setVehicles((p) =>
                      p.map((v) =>
                        v.id === id
                          ? { ...v, capabilityStatus, lastInspection: today, notes }
                          : v,
                      ),
                    );
                  }}
                />
              }
            />
            <Route
              path="approvals"
              element={
                <ApprovalsPage
                  pending={pendingDepartures}
                  flagged={flagged}
                  onApprovePending={(id) => {
                    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                    setPendingDepartures((p) =>
                      p.map((d) => (d.id === id ? { ...d, status: 'approved', approvedAt: time } : d)),
                    );
                  }}
                  onUpdateFlag={(id, outcome, reasonCode, note) => {
                    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                    const reviewedAt = `Today ${time}`;
                    const reviewedBy = user?.name ?? 'Station Manager';
                    setFlagged((p) =>
                      p.map((f) =>
                        f.id === id
                          ? {
                              ...f,
                              resolved: true,
                              resolutionStatus: outcome,
                              reasonCode,
                              correctionNote: note,
                              reviewedAt,
                              reviewedBy,
                            }
                          : f,
                      ),
                    );
                  }}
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
