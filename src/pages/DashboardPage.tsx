import { Link } from 'react-router-dom';
import type { OverviewResponse } from '../api/station.api';
import { useLanguage } from '../i18n/useLanguage';
import type { FlaggedDeparture } from '../types';

interface DashboardPageProps {
  overview: OverviewResponse | null;
  flagged: FlaggedDeparture[];
}

export function DashboardPage({ overview, flagged }: DashboardPageProps) {
  const { t } = useLanguage();
  const openFlags = flagged.filter(
    (f) => (f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open')) === 'open',
  );
  const recentFlags = flagged.slice(0, 5);

  const departuresToday = overview?.kpis.departuresToday ?? 0;
  const dailyRevenueEtb = overview?.kpis.dailyRevenueEtb ?? 0;
  const onTimeRatePct = overview?.kpis.onTimeRatePct ?? 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.dashboard.title}</h1>
          <p className="page-subtitle">{t.dashboard.subtitle}</p>
        </div>
      </div>

      {openFlags.length > 0 ? (
        <div className="alert-banner alert-danger" role="status">
          <div className="alert-banner-body">
            <svg className="alert-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm0 9a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <div className="alert-banner-title">{t.dashboard.alertTitle}</div>
              <div className="alert-banner-text">
                {openFlags.length === 1
                  ? t.dashboard.alertSingle
                  : t.dashboard.alertMultiple(openFlags.length)}
              </div>
            </div>
          </div>
          <Link to="/approvals" className="btn btn-danger-solid">
            {t.dashboard.reviewFlagsBtn}
          </Link>
        </div>
      ) : (
        <div className="alert-banner alert-success" role="status">
          <div className="alert-banner-body">
            <svg className="alert-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <div className="alert-banner-title">{t.dashboard.allClearTitle}</div>
              <div className="alert-banner-text">{t.dashboard.allClearBody}</div>
            </div>
          </div>
        </div>
      )}

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiDepartures}</div>
          <div className="kpi-value">{departuresToday}</div>
          <div className="kpi-hint">{t.dashboard.kpiDeparturesHint}</div>
        </div>
        <div className={`card${openFlags.length > 0 ? ' kpi-card-flagged' : ''}`}>
          <div className="kpi-label">{t.dashboard.kpiFlagged}</div>
          <div className="kpi-value">{openFlags.length}</div>
          <div className="kpi-hint">
            {openFlags.length > 0 ? t.dashboard.kpiFlaggedOpenHint : t.dashboard.kpiFlaggedClearHint}
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiRevenue}</div>
          <div className="kpi-value">{dailyRevenueEtb.toLocaleString()} ETB</div>
          <div className="kpi-hint">{t.dashboard.kpiRevenueHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiOnTime}</div>
          <div className="kpi-value">{onTimeRatePct}%</div>
          <div className="kpi-hint">{t.dashboard.kpiOnTimeHint}</div>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2 className="section-title">{t.dashboard.recentFlagsTitle}</h2>
            <p className="section-subtitle">{t.dashboard.recentFlagsSubtitle}</p>
          </div>
          <Link to="/approvals" className="btn btn-outline">
            {t.dashboard.viewAll}
          </Link>
        </div>

        <div className="table-wrapper table-embedded">
          <table>
            <thead>
              <tr>
                <th>{t.dashboard.colTripId}</th>
                <th>{t.dashboard.colRoute}</th>
                <th>{t.dashboard.colDriver}</th>
                <th>{t.dashboard.colPlate}</th>
                <th>{t.dashboard.colDeparted}</th>
                <th>{t.dashboard.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {recentFlags.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    {t.dashboard.noFlags}
                  </td>
                </tr>
              ) : (
                recentFlags.map((item) => {
                  const status = item.resolutionStatus ?? (item.resolved ? 'resolved' : 'open');
                  const badgeCls =
                    status === 'escalated'
                      ? 'badge-pending'
                      : status === 'resolved'
                        ? 'badge-approved'
                        : 'badge-flagged';
                  const label =
                    status === 'escalated'
                      ? t.dashboard.statusEscalated
                      : status === 'resolved'
                        ? t.dashboard.statusResolved
                        : t.dashboard.statusOpen;
                  return (
                    <tr key={item.id}>
                      <td className="mono nowrap">{item.tripId}</td>
                      <td>{item.route}</td>
                      <td>{item.driverName}</td>
                      <td className="mono">{item.plateNo}</td>
                      <td className="tabular">{item.departedAt}</td>
                      <td>
                        <span className={`badge ${badgeCls}`}>{label}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
