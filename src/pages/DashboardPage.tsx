import { Link } from 'react-router-dom';
import type { OverviewResponse } from '../api/station.api';
import type { FlaggedDeparture, OperatorAccount, StationTrip } from '../types';

interface DashboardPageProps {
  overview: OverviewResponse | null;
  trips: StationTrip[];
  operators: OperatorAccount[];
  flagged: FlaggedDeparture[];
}

function tripStatusBadge(
  status: string,
  isFlagged: boolean,
  flagResolution?: 'open' | 'resolved' | 'escalated',
): { cls: string; label: string } {
  if (flagResolution === 'resolved') return { cls: 'badge-corrected', label: 'Corrected' };
  if (flagResolution === 'escalated') return { cls: 'badge-locked', label: 'Escalated' };
  if (isFlagged || status === 'Rejected') return { cls: 'badge-flagged', label: 'Flagged' };
  if (status === 'Boarding') return { cls: 'badge-boarding', label: 'Boarding' };
  if (status === 'Approved') return { cls: 'badge-active', label: 'Approved' };
  if (status === 'Announced') return { cls: 'badge-pending', label: 'Pending' };
  return { cls: 'badge-departed', label: status };
}

const TODAY_LABEL = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function DashboardPage({ overview, trips, operators, flagged }: DashboardPageProps) {
  const flagByTripId = new Map(
    flagged.map((f) => [f.tripId, f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open')]),
  );
  const openFlags = flagged.filter(
    (f) => (f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open')) === 'open',
  );
  const firstFlag = openFlags[0];
  const seatsSold = trips.reduce((sum, trip) => sum + trip.bookedSeats, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station oversight</h1>
          <p className="page-subtitle">{TODAY_LABEL}</p>
        </div>
      </div>

      {openFlags.length > 0 && firstFlag ? (
        <div className="alert-banner alert-danger" role="status">
          <span className="alert-banner-text">
            {openFlags.length === 1
              ? `1 vehicle flagged without clearance: ${firstFlag.plateNo} at ${firstFlag.departedAt}`
              : `${openFlags.length} vehicles flagged without clearance`}
          </span>
          <Link to="/approvals" className="btn btn-sm btn-danger-solid">
            Review flag
          </Link>
        </div>
      ) : (
        <div className="alert-banner alert-success" role="status">
          <span className="alert-banner-text">No open flagged departures for this station.</span>
        </div>
      )}

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">Departures today</div>
          <div className="kpi-value">{overview?.kpis.departuresToday ?? trips.length}</div>
          <div className="kpi-hint">{trips.length} active queue records</div>
        </div>
        <div className="card">
          <div className="kpi-label">Pending approval</div>
          <div className="kpi-value">{overview?.kpis.pendingApprovals ?? 0}</div>
          <div className="kpi-hint">Waiting on operators</div>
        </div>
        <div className="card">
          <div className="kpi-label">Seats sold</div>
          <div className="kpi-value">{seatsSold}</div>
          <div className="kpi-hint">Online and walk-in</div>
        </div>
        <div className="card">
          <div className="kpi-label">Revenue</div>
          <div className="kpi-value">
            ETB {(overview?.kpis.dailyRevenueEtb ?? 0).toLocaleString()}
          </div>
          <div className="kpi-hint">Today</div>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Recent departures</h2>
          <Link to="/departures" className="btn-link">
            View all
          </Link>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Plate</th>
                <th>Route</th>
                <th>Seats</th>
                <th>Approval</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {trips.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    No departures recorded yet.
                  </td>
                </tr>
              ) : (
                trips.slice(0, 5).map((trip) => {
                  const badge = tripStatusBadge(trip.status, trip.isFlagged, flagByTripId.get(trip.id));
                  return (
                    <tr key={trip.id}>
                      <td className="tabular nowrap">{trip.plannedDeparture}</td>
                      <td className="mono nowrap">{trip.plateNo}</td>
                      <td>{trip.route}</td>
                      <td className="tabular">
                        {trip.bookedSeats}/{trip.capacity}
                      </td>
                      <td className="mono nowrap">{trip.approvalCode ?? '—'}</td>
                      <td>
                        <span className={`badge ${badge.cls}`}>{badge.label}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Operators on duty</h2>
          <Link to="/operators" className="btn-link">
            View all
          </Link>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Operator</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Status</th>
                <th className="col-actions" />
              </tr>
            </thead>
            <tbody>
              {operators.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    No operators assigned yet.
                  </td>
                </tr>
              ) : (
                operators.map((op) => (
                  <tr key={op.id}>
                    <td className="cell-primary">{op.name}</td>
                    <td className="mono nowrap">{op.phone}</td>
                    <td className="mono">{op.email}</td>
                    <td>
                      <span className={`badge ${op.isActive ? 'badge-active' : 'badge-locked'}`}>
                        {op.isActive ? 'Active' : 'Locked'}
                      </span>
                    </td>
                    <td className="col-actions">
                      <Link to="/operators" className="btn-link">
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
