import { STATION_ANALYTICS } from '../api/reports.api';
import type { FlaggedDeparture } from '../types';

export function DashboardPage({ flagged }: { flagged: FlaggedDeparture[] }) {
  const openFlags = flagged.filter((f) => !f.resolved);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station Oversight Dashboard</h1>
          <p className="page-subtitle">Scoped analytics, operator oversight, and flagged unapproved departures</p>
        </div>
      </div>

      {openFlags.length > 0 && (
        <div className="card" style={{ borderColor: '#FCA5A5', background: '#FEE2E2', color: '#991B1B', marginBottom: 18 }}>
          <strong>Attention:</strong> {openFlags.length} unapproved departure(s) flagged by system cron require post-departure review.
        </div>
      )}

      <div className="kpi-grid">
        <div className="card"><div className="kpi-label">Departures Today</div><div className="kpi-value">{STATION_ANALYTICS.departuresToday}</div></div>
        <div className="card"><div className="kpi-label">Open Flagged Trips</div><div className="kpi-value">{openFlags.length}</div></div>
        <div className="card"><div className="kpi-label">Daily Revenue</div><div className="kpi-value">{STATION_ANALYTICS.dailyRevenueEtb.toLocaleString()} ETB</div></div>
        <div className="card"><div className="kpi-label">On-Time Rate</div><div className="kpi-value">{STATION_ANALYTICS.onTimeRatePct}%</div></div>
      </div>
    </div>
  );
}
