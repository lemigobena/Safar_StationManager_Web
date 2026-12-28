import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

interface SidebarProps {
  station: string;
  managerName: string;
  openFlagsCount?: number;
  onLogout: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SM';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

function NavIcon({ kind }: { kind: 'dash' | 'ops' | 'drivers' | 'departures' | 'approvals' | 'reports' | 'audit' }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (kind === 'dash') {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    );
  }
  if (kind === 'ops') {
    return (
      <svg {...props}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (kind === 'drivers') {
    return (
      <svg {...props}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="12" r="2.2" />
        <path d="M14 10h4M14 14h3" />
      </svg>
    );
  }
  if (kind === 'departures') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (kind === 'approvals') {
    return (
      <svg {...props}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (kind === 'reports') {
    return (
      <svg {...props}>
        <path d="M3 3v18h18" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </svg>
  );
}

export function Sidebar({ station, managerName, openFlagsCount = 0, onLogout }: SidebarProps) {
  const { t } = useLanguage();

  const navItems: Array<{ to: string; label: string; icon: 'dash' | 'ops' | 'drivers' | 'departures' | 'approvals' | 'reports' | 'audit'; badge?: number }> = [
    { to: '/', label: t.nav.dashboard, icon: 'dash' },
    { to: '/operators', label: 'Operators', icon: 'ops' },
    { to: '/drivers', label: t.nav.drivers, icon: 'drivers' },
    { to: '/departures', label: 'Departures', icon: 'departures' },
    { to: '/approvals', label: t.nav.approvals, icon: 'approvals', badge: openFlagsCount },
    { to: '/reports', label: 'Reports', icon: 'reports' },
    { to: '/audit', label: 'Audit trail', icon: 'audit' },
  ];

  const shortStation = station.replace(/^Addis Ababa\s*—\s*/i, '').replace(/\s*Terminal$/i, '');

  return (
    <aside className="sf-sidebar" aria-label="Primary navigation">
      <div className="sf-sb-brand sf-sb-brand-vertical">
        <img
          src="/safar-logo-vertical-light.svg"
          alt="Safar"
          className="sf-sb-logo-vertical"
        />
      </div>

      <nav className="sf-sb-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `sf-sb-link${isActive ? ' active' : ''}`}
          >
            <span className="sf-sb-link-inner">
              <span className="sf-sb-icon">
                <NavIcon kind={item.icon} />
              </span>
              <span>{item.label}</span>
            </span>
            {Boolean(item.badge && item.badge > 0) && (
              <span className="sf-sb-badge sf-sb-badge-alert" aria-label={`${item.badge} open`}>
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sf-sb-footer">
        <div className="sf-sb-account">
          <span className="sf-sb-avatar">{getInitials(managerName)}</span>
          <span className="sf-sb-account-meta">
            <span className="sf-sb-account-name">{managerName}</span>
            <span className="sf-sb-account-role">{shortStation || t.roleLabel}</span>
          </span>
        </div>

        <button type="button" className="sf-sb-signout" onClick={onLogout}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>{t.signOut}</span>
        </button>
      </div>
    </aside>
  );
}
