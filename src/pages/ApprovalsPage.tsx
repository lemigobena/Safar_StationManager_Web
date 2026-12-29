import { useEffect, useState } from 'react';
import { CorrectionDrawer } from '../components/CorrectionDrawer';
import { useLanguage } from '../i18n/useLanguage';
import type { CorrectionReasonCode, FlaggedDeparture } from '../types';

interface ApprovalsPageProps {
  flagged: FlaggedDeparture[];
  onUpdateFlag: (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => Promise<void>;
}

export function ApprovalsPage({ flagged, onUpdateFlag }: ApprovalsPageProps) {
  const { t } = useLanguage();
  const [drawerItemId, setDrawerItemId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const drawerItem = drawerItemId ? flagged.find((f) => f.id === drawerItemId) ?? null : null;

  const handleSubmit = async (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => {
    await onUpdateFlag(id, outcome, reasonCode, note);
    setToast(t.approvals.toastSaved);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.nav.approvals}</h1>
          <p className="page-subtitle">
            {flagged.length === 0 ? t.approvals.subtitleEmpty : t.approvals.subtitleHasFlags}
          </p>
        </div>
      </div>

      {flagged.length === 0 ? (
        <div className="state-card">
          <div className="state-card-title">{t.approvals.emptyTitle}</div>
          <div className="state-card-text">{t.approvals.emptyText}</div>
        </div>
      ) : (
        <section className="card section-card">
          <div className="section-card-head">
            <h2 className="section-title">{t.approvals.flagsTitle}</h2>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{t.approvals.colDate}</th>
                  <th>{t.approvals.colPlate}</th>
                  <th>{t.approvals.colRoute}</th>
                  <th>{t.approvals.colDriver}</th>
                  <th>{t.approvals.colStatus}</th>
                  <th className="col-actions" />
                </tr>
              </thead>
              <tbody>
                {flagged.map((f) => {
                  const status = f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open');
                  const isOpen = status === 'open';
                  const badgeCls =
                    status === 'escalated'
                      ? 'badge-locked'
                      : status === 'resolved'
                        ? 'badge-corrected'
                        : 'badge-flagged';
                  const badgeLabel =
                    status === 'escalated'
                      ? t.tripStatus.escalated
                      : status === 'resolved'
                        ? t.tripStatus.corrected
                        : t.tripStatus.flagged;
                  return (
                    <tr key={f.id}>
                      <td className="tabular nowrap">{f.departedAt}</td>
                      <td className="mono nowrap">{f.plateNo}</td>
                      <td>{f.route}</td>
                      <td>{f.driverName}</td>
                      <td>
                        <span className={`badge ${badgeCls}`}>{badgeLabel}</span>
                      </td>
                      <td className="col-actions">
                        <button
                          type="button"
                          className="btn-link"
                          onClick={() => setDrawerItemId(f.id)}
                        >
                          {isOpen ? t.approvals.actionManage : t.approvals.actionView}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <CorrectionDrawer
        key={drawerItem?.id ?? 'closed'}
        item={drawerItem}
        onClose={() => setDrawerItemId(null)}
        onSubmit={handleSubmit}
      />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
