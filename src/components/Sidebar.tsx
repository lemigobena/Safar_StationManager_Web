import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard' },
  { to: '/operators', label: 'Station Operators' },
  { to: '/drivers', label: 'Drivers & Vehicles' },
  { to: '/approvals', label: 'Flagged Departures' },
  { to: '/reports', label: 'Station Reports' },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div>
          <div className="brand-name">SAFAR</div>
          <div className="brand-role">Station Manager</div>
        </div>
      </div>
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}
