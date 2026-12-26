import { useState } from 'react';
import { CorrectionDrawer } from '../components/CorrectionDrawer';
import { useLanguage } from '../i18n/useLanguage';
import type { CorrectionReasonCode, FlaggedDeparture, PendingDeparture } from '../types';

type QueueStatus = 'pending' | 'flagged' | 'approved' | 'resolved' | 'escalated';
type StatusFilter = 'all' | QueueStatus;

interface QueueRow {
  key: string;
  id: string;
  kind: 'pending' | 'flagged';
  status: QueueStatus;
  tripId: string;
  route: string;
  driverName: string;
  plateNo: string;
  timeText: string;
  subText: string;
  correctionNote?: string;
  approvedAt?: string;
  flagItem?: FlaggedDeparture;
}

const STATUS_ORDER: Record<QueueStatus, number> = {
  flagged: 0,
  pending: 1,
  escalated: 2,
  approved: 3,
  resolved: 4,
};

function badgeClass(status: QueueStatus): string {
  if (status === 'flagged') return 'badge-flagged';
  if (status === 'pending' || status === 'escalated') return 'badge-pending';
  return 'badge-approved';
}

interface ApprovalsPageProps {
  pending: PendingDeparture[];
  flagged: FlaggedDeparture[];
  onUpdateFlag: (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => Promise<void>;
}

export function ApprovalsPage({ pending, flagged, onUpdateFlag }: ApprovalsPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [drawerItemId, setDrawerItemId] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  const drawerItem = drawerItemId ? flagged.find((f) => f.id === drawerItemId) ?? null : null;

  const rows: QueueRow[] = [
    ...flagged.map((f): QueueRow => {
      const resolution = f.resolutionStatus ?? (f.resolved ? 'resolved' : 'open');
      const status: QueueStatus =
        resolution === 'open' ? 'flagged' : resolution === 'escalated' ? 'escalated' : 'resolved';
      return {
        key: `flg-${f.id}`,
        id: f.id,
        kind: 'flagged',
        status,
        tripId: f.tripId,
        route: f.route,
        driverName: f.driverName,
        plateNo: f.plateNo,
        timeText: `${t.approvals.departedPrefix} ${f.departedAt}`,
        subText: f.reasonCode ? t.drawer.reasons[f.reasonCode] : '',
        correctionNote: f.correctionNote,
        flagItem: f,
      };
    }),
    ...pending.map((p): QueueRow => ({
      key: `pnd-${p.id}`,
      id: p.id,
      kind: 'pending',
      status: p.status,
      tripId: p.tripId,
      route: p.route,
      driverName: p.driverName,
      plateNo: p.plateNo,
      timeText: `${t.approvals.scheduledPrefix} ${p.scheduledAt}`,
      subText: `${t.approvals.seatsLabel(p.seatsBooked, p.seatsTotal)}`,
      approvedAt: p.approvedAt,
    })),
  ].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  const counts = {
    total: rows.length,
    flagged: rows.filter((r) => r.status === 'flagged').length,
    pending: rows.filter((r) => r.status === 'pending').length,
    escalated: rows.filter((r) => r.status === 'escalated').length,
    approved: rows.filter((r) => r.status === 'approved').length,
    resolved: rows.filter((r) => r.status === 'resolved').length,
  };

  const query = search.trim().toLowerCase();
  const visibleRows = rows.filter((row) => {
    if (filter !== 'all' && row.status !== filter) return false;
    if (!query) return true;
    return (
      row.tripId.toLowerCase().includes(query) ||
      row.route.toLowerCase().includes(query) ||
      row.driverName.toLowerCase().includes(query) ||
      row.plateNo.toLowerCase().includes(query)
    );
  });

  const statusLabel = (status: QueueStatus) => {
    if (status === 'flagged') return t.approvals.statusFlagged;
    if (status === 'pending') return t.approvals.statusPending;
    if (status === 'escalated') return t.approvals.statusEscalated;
    if (status === 'approved') return t.approvals.statusApproved;
    return t.approvals.statusResolved;
  };

  const handleSubmitCorrection = async (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => {
    setActionError('');
    try {
      await onUpdateFlag(id, outcome, reasonCode, note);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save correction.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.approvals.title}</h1>
          <p className="page-subtitle">{t.approvals.subtitle}</p>
        </div>
      </div>

      {actionError && (
        <div className="login-error" role="alert">
          {actionError}
        </div>
      )}

      <div className="stat-strip">
        <div className="stat-chip">
          <span className="stat-chip-label">{t.approvals.statTotal}</span>
          <strong className="stat-chip-value tabular">{counts.total}</strong>
        </div>
        <div className="stat-chip stat-chip-suspended">
          <span className="stat-chip-label">{t.approvals.statFlagged}</span>
          <strong className="stat-chip-value tabular">{counts.flagged}</strong>
        </div>
        <div className="stat-chip stat-chip-pending">
          <span className="stat-chip-label">{t.approvals.statPending}</span>
          <strong className="stat-chip-value tabular">{counts.pending}</strong>
        </div>
        <div className="stat-chip stat-chip-pending">
          <span className="stat-chip-label">{t.approvals.statEscalated}</span>
          <strong className="stat-chip-value tabular">{counts.escalated}</strong>
        </div>
        <div className="stat-chip stat-chip-active">
          <span className="stat-chip-label">{t.approvals.statApproved}</span>
          <strong className="stat-chip-value tabular">{counts.approved}</strong>
        </div>
        <div className="stat-chip stat-chip-active">
          <span className="stat-chip-label">{t.approvals.statResolved}</span>
          <strong className="stat-chip-value tabular">{counts.resolved}</strong>
        </div>
      </div>

      <div className="card section-card">
        <div className="toolbar">
          <input
            id="ap-search"
            name="approvalsSearch"
            type="search"
            className="search-input"
            aria-label={t.approvals.searchLabel}
            placeholder={t.approvals.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-pills" role="group" aria-label={t.approvals.colStatus}>
            {(
              [
                ['all', t.approvals.filterAll],
                ['flagged', t.approvals.statusFlagged],
                ['pending', t.approvals.statusPending],
                ['escalated', t.approvals.statusEscalated],
                ['approved', t.approvals.statusApproved],
                ['resolved', t.approvals.statusResolved],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-pill${filter === key ? ' active' : ''}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div tabIndex={0} role="region" aria-label={t.approvals.title} className="table-wrapper table-embedded">
          <table>
            <thead>
              <tr>
                <th>{t.approvals.colTrip}</th>
                <th>{t.approvals.colRoute}</th>
                <th>{t.approvals.colDriverPlate}</th>
                <th>{t.approvals.colSchedule}</th>
                <th>{t.approvals.colStatus}</th>
                <th className="col-actions">{t.approvals.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    {rows.length === 0 ? t.approvals.emptyAll : t.approvals.emptyFiltered}
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => (
                  <tr key={row.key}>
                    <td className="mono nowrap">{row.tripId}</td>
                    <td>
                      <div className="cell-primary">{row.route}</div>
                      {row.subText && <div className="cell-subtext">{row.subText}</div>}
                    </td>
                    <td>
                      <div>{row.driverName}</div>
                      <div className="cell-subtext mono">{row.plateNo}</div>
                    </td>
                    <td className="tabular nowrap">{row.timeText}</td>
                    <td>
                      <span className={`badge ${badgeClass(row.status)}`}>
                        {statusLabel(row.status)}
                      </span>
                    </td>
                    <td>
                      {row.status === 'flagged' && row.flagItem && (
                        <button
                          type="button"
                          className="btn btn-sm btn-danger-solid"
                          onClick={() => setDrawerItemId(row.id)}
                        >
                          {t.approvals.actionReviewFlag}
                        </button>
                      )}
                      {(row.status === 'resolved' || row.status === 'escalated') && row.flagItem && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          onClick={() => setDrawerItemId(row.id)}
                        >
                          {t.approvals.actionViewAudit}
                        </button>
                      )}
                      {(row.status === 'pending' || row.status === 'approved') && (
                        <span className="cell-subtext nowrap">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CorrectionDrawer
        key={drawerItem?.id ?? 'closed'}
        item={drawerItem}
        onClose={() => setDrawerItemId(null)}
        onSubmit={handleSubmitCorrection}
      />
    </div>
  );
}
