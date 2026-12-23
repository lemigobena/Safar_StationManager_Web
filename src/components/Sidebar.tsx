import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';

interface SidebarProps {
  openFlagsCount?: number;
}

export function Sidebar({ openFlagsCount = 0 }: SidebarProps) {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.dashboard },
    { to: '/operators', label: t.nav.operators },
    { to: '/drivers', label: t.nav.drivers },
    { to: '/approvals', label: t.nav.approvals, badge: openFlagsCount },
    { to: '/reports', label: t.nav.reports },
  ];

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div>
          <div className="brand-name">SAFAR</div>
          <div className="brand-role">{t.roleLabel}</div>
        </div>
      </div>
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
    </aside>
  );
}
