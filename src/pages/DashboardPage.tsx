import { Link } from 'react-router-dom';
import type { OverviewResponse } from '../api/station.api';
import { useLanguage } from '../i18n/useLanguage';
import type { Translations } from '../i18n/translations';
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
  t: Translations,
  flagResolution?: 'open' | 'resolved' | 'escalated',
): { cls: string; label: string } {
  if (flagResolution === 'resolved') return { cls: 'badge-corrected', label: t.tripStatus.corrected };
  if (flagResolution === 'escalated') return { cls: 'badge-locked', label: t.tripStatus.escalated };
  if (isFlagged || status === 'Rejected') return { cls: 'badge-flagged', label: t.tripStatus.flagged };
  if (status === 'Boarding') return { cls: 'badge-boarding', label: t.tripStatus.boarding };
  if (status === 'Approved') return { cls: 'badge-active', label: t.tripStatus.approved };
  if (status === 'Announced') return { cls: 'badge-pending', label: t.tripStatus.pending };
  if (status === 'Departed') return { cls: 'badge-departed', label: t.tripStatus.departed };
  return { cls: 'badge-departed', label: status };
}

const TODAY_DATES: Record<string, string> = {
  en: new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  am: new Date().toLocaleDateString('am-ET', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  om: new Date().toLocaleDateString('om-ET', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
};

export function DashboardPage({ overview, trips, operators, flagged }: DashboardPageProps) {
  const { t } = useLanguage();
  const todayLabel = TODAY_DATES[t.htmlLang] ?? TODAY_DATES.en;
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
          <h1 className="page-title">{t.dashboard.title}</h1>
          <p className="page-subtitle">{todayLabel}</p>
        </div>
      </div>

      {openFlags.length > 0 && firstFlag ? (
        <div className="alert-banner alert-danger" role="status">
          <span className="alert-banner-text">
            {openFlags.length === 1
              ? t.dashboard.alertSinglePlate(firstFlag.plateNo, firstFlag.departedAt)
              : t.dashboard.alertMultiple(openFlags.length)}
          </span>
          <Link to="/approvals" className="btn btn-sm btn-danger-solid">
            {t.dashboard.reviewFlagsBtn}
          </Link>
        </div>
      ) : (
        <div className="alert-banner alert-success" role="status">
          <span className="alert-banner-text">{t.dashboard.allClearBody}</span>
        </div>
      )}

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiDepartures}</div>
          <div className="kpi-value">{overview?.kpis.departuresToday ?? trips.length}</div>
          <div className="kpi-hint">{t.dashboard.kpiDeparturesQueueHint(trips.length)}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiPendingApproval}</div>
          <div className="kpi-value">{overview?.kpis.pendingApprovals ?? 0}</div>
          <div className="kpi-hint">{t.dashboard.kpiPendingApprovalHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiSeatsSold}</div>
          <div className="kpi-value">{seatsSold}</div>
          <div className="kpi-hint">{t.dashboard.kpiSeatsSoldHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiRevenue}</div>
          <div className="kpi-value">
            ETB {(overview?.kpis.dailyRevenueEtb ?? 0).toLocaleString()}
          </div>
          <div className="kpi-hint">{t.dashboard.kpiRevenueHint}</div>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.dashboard.recentDeparturesTitle}</h2>
          <Link to="/departures" className="btn-link">
            {t.dashboard.viewAll}
          </Link>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.dashboard.colTime}</th>
                <th>{t.dashboard.colPlate}</th>
                <th>{t.dashboard.colRoute}</th>
                <th>{t.dashboard.colSeats}</th>
                <th>{t.dashboard.colApproval}</th>
                <th>{t.dashboard.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {trips.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    {t.dashboard.emptyDepartures}
                  </td>
                </tr>
              ) : (
                trips.slice(0, 5).map((trip) => {
                  const badge = tripStatusBadge(trip.status, trip.isFlagged, t, flagByTripId.get(trip.id));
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
          <h2 className="section-title">{t.dashboard.operatorsOnDutyTitle}</h2>
          <Link to="/operators" className="btn-link">
            {t.dashboard.viewAll}
          </Link>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.dashboard.colOperator}</th>
                <th>{t.dashboard.colPhone}</th>
                <th>{t.dashboard.colEmail}</th>
                <th>{t.dashboard.colStatus}</th>
                <th className="col-actions" />
              </tr>
            </thead>
            <tbody>
              {operators.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    {t.dashboard.emptyOperators}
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
                        {op.isActive ? t.operators.statusActive : t.operators.statusLocked}
                      </span>
                    </td>
                    <td className="col-actions">
                      <Link to="/operators" className="btn-link">
                        {t.dashboard.actionView}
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
