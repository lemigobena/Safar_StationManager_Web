import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ProfilePasswordModal } from '../components/ProfilePasswordModal';
import { Sidebar } from '../components/Sidebar';
import { useLanguage } from '../i18n/useLanguage';

interface DashboardLayoutProps {
  station: string;
  managerName: string;
  openFlagsCount: number;
  onChangePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  onLogout: () => void;
}

export function DashboardLayout({
  station,
  managerName,
  openFlagsCount,
  onChangePassword,
  onLogout,
}: DashboardLayoutProps) {
  const { t } = useLanguage();
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="app-shell">
      <Sidebar
        station={station}
        managerName={managerName}
        openFlagsCount={openFlagsCount}
        onOpenProfile={() => setProfileOpen(true)}
        onLogout={onLogout}
      />
      <div className="main-col">
        <Navbar station={station} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
      <ProfilePasswordModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        onSubmit={async (currentPassword, newPassword) => {
          await onChangePassword(currentPassword, newPassword);
          setToast(t.profile.toastSaved);
        }}
      />
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
