import { STATION_ANALYTICS } from '../api/reports.api';

export function ReportsPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station Analytics &amp; Reports</h1>
          <p className="page-subtitle">Scoped performance summary for Addis Ababa — Mercato Terminal</p>
        </div>
      </div>
      <div className="kpi-grid">
        <div className="card"><div className="kpi-label">Departures Today</div><div className="kpi-value">{STATION_ANALYTICS.departuresToday}</div></div>
        <div className="card"><div className="kpi-label">Daily Revenue</div><div className="kpi-value">{STATION_ANALYTICS.dailyRevenueEtb.toLocaleString()} ETB</div></div>
        <div className="card"><div className="kpi-label">On-Time Compliance</div><div className="kpi-value">{STATION_ANALYTICS.onTimeRatePct}%</div></div>
      </div>
    </div>
  );
}
