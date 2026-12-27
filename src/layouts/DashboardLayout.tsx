import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';

interface DashboardLayoutProps {
  station: string;
  managerName: string;
  openFlagsCount: number;
  onLogout: () => void;
}

export function DashboardLayout({ station, managerName, openFlagsCount, onLogout }: DashboardLayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar
        station={station}
        managerName={managerName}
        openFlagsCount={openFlagsCount}
        onLogout={onLogout}
      />
      <div className="main-col">
        <Navbar station={station} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
