import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

interface SidebarProps {
  station: string;
  managerName: string;
  openFlagsCount?: number;
  onLogout: () => void;
}

export function Sidebar({ station, managerName, openFlagsCount = 0, onLogout }: SidebarProps) {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.dashboard },
    { to: '/operators', label: 'Operators' },
    { to: '/drivers', label: t.nav.drivers },
    { to: '/departures', label: 'Departures' },
    { to: '/approvals', label: t.nav.approvals, badge: openFlagsCount },
    { to: '/reports', label: 'Reports' },
    { to: '/audit', label: 'Audit trail' },
  ];

  const shortStation = station.replace(/^Addis Ababa\s*—\s*/i, '').replace(/\s*Terminal$/i, '');

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-wordmark">SAFAR</div>
        <div className="brand-meta">
          {t.roleLabel} · {shortStation || station}
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span>{item.label}</span>
            {Boolean(item.badge && item.badge > 0) && (
              <span className="nav-badge" aria-label={`${item.badge} open`}>
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">{managerName}</div>
        <button type="button" className="sidebar-signout" onClick={onLogout}>
          {t.signOut}
        </button>
      </div>
    </aside>
  );
}
