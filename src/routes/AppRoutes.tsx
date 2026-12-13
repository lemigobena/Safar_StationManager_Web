import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { INITIAL_FLAGGED } from '../api/approvals.api';
import { loginStationManager } from '../api/auth.api';
import { INITIAL_OPERATORS, INITIAL_STATION_DRIVERS } from '../api/station.api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ApprovalsPage } from '../pages/ApprovalsPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DriversVehiclesPage } from '../pages/DriversVehiclesPage';
import { LoginPage } from '../pages/LoginPage';
import { OperatorsPage } from '../pages/OperatorsPage';
import { ReportsPage } from '../pages/ReportsPage';
import type { FlaggedDeparture, Language, OperatorAccount, StationDriver } from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<ReturnType<typeof loginStationManager> | null>(() => loginStationManager(''));
  const [lang, setLang] = useState<Language>('EN');
  const [operators, setOperators] = useState<OperatorAccount[]>(INITIAL_OPERATORS);
  const [drivers, setDrivers] = useState<StationDriver[]>(INITIAL_STATION_DRIVERS);
  const [flagged, setFlagged] = useState<FlaggedDeparture[]>(INITIAL_FLAGGED);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={(e) => setUser(loginStationManager(e))} />} />
        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={Boolean(user)}>
              <DashboardLayout
                station={user?.station ?? ''}
                managerName={user?.name ?? ''}
                lang={lang}
                onLangChange={setLang}
                onLogout={() => setUser(null)}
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
                onDelete={(id) => setOperators((p) => p.filter((o) => o.id !== id))}
              />
            }
          />
          <Route
            path="drivers"
            element={
              <DriversVehiclesPage
                drivers={drivers}
                onDeleteDriver={(id) => setDrivers((p) => p.filter((d) => d.id !== id))}
              />
            }
          />
          <Route
            path="approvals"
            element={
              <ApprovalsPage
                flagged={flagged}
                onResolve={(id, note) =>
                  setFlagged((p) => p.map((f) => (f.id === id ? { ...f, resolved: true, correctionNote: note } : f)))
                }
              />
            }
          />
          <Route path="reports" element={<ReportsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
