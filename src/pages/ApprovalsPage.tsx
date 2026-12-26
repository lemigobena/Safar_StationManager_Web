import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { FlaggedDeparture, PendingDeparture } from '../types';

type QueueStatus = 'pending' | 'flagged' | 'approved' | 'resolved';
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
}

const STATUS_ORDER: Record<QueueStatus, number> = {
  flagged: 0,
  pending: 1,
  approved: 2,
  resolved: 3,
};

function badgeClass(status: QueueStatus): string {
  if (status === 'flagged') return 'badge-flagged';
  if (status === 'pending') return 'badge-pending';
  return 'badge-approved';
}

interface ApprovalsPageProps {
  pending: PendingDeparture[];
  flagged: FlaggedDeparture[];
  onApprovePending: (id: string) => void;
  onResolve: (id: string, note: string) => void;
}

export function ApprovalsPage({
  pending,
  flagged,
  onApprovePending,
  onResolve,
}: ApprovalsPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [noteErrors, setNoteErrors] = useState<Record<string, string>>({});

  const rows: QueueRow[] = [
    ...flagged.map((f): QueueRow => ({
      key: `flg-${f.id}`,
      id: f.id,
      kind: 'flagged',
      status: f.resolved ? 'resolved' : 'flagged',
      tripId: f.tripId,
      route: f.route,
      driverName: f.driverName,
      plateNo: f.plateNo,
      timeText: `${t.approvals.departedPrefix} ${f.departedAt}`,
      subText: '',
      correctionNote: f.correctionNote,
    })),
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
      subText: `${t.approvals.seatsLabel(p.seatsBooked, p.seatsTotal)} · ${p.operatorName}`,
      approvedAt: p.approvedAt,
    })),
  ].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  const counts = {
    total: rows.length,
    pending: rows.filter((r) => r.status === 'pending').length,
    flagged: rows.filter((r) => r.status === 'flagged').length,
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
    if (status === 'approved') return t.approvals.statusApproved;
    return t.approvals.statusResolved;
  };

  const handleResolveSubmit = (id: string) => {
    const clean = (notes[id] ?? '').trim();
    if (!clean) {
      setNoteErrors((prev) => ({ ...prev, [id]: t.approvals.errorNoteRequired }));
      return;
    }
    setNoteErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    onResolve(id, clean);
    setNotes((prev) => ({ ...prev, [id]: '' }));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.approvals.title}</h1>
          <p className="page-subtitle">{t.approvals.subtitle}</p>
        </div>
      </div>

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
                <th>{t.approvals.colAction}</th>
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
                    <td className="tabular">{row.timeText}</td>
                    <td>
                      <span className={`badge ${badgeClass(row.status)}`}>
                        {statusLabel(row.status)}
                      </span>
                    </td>
                    <td>
                      {row.status === 'pending' && (
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={() => onApprovePending(row.id)}
                        >
                          {t.approvals.actionApprove}
                        </button>
                      )}
                      {row.status === 'approved' && (
                        <span className="cell-subtext">
                          {t.approvals.approvedAtLabel(row.approvedAt ?? '')}
                        </span>
                      )}
                      {row.status === 'resolved' && (
                        <span className="cell-subtext">{row.correctionNote}</span>
                      )}
                      {row.status === 'flagged' && (
                        <div className="inline-correction">
                          <div className="inline-action">
                            <input
                              id={`note-${row.id}`}
                              name={`correctionNote-${row.id}`}
                              type="text"
                              autoComplete="off"
                              aria-label={t.approvals.noteLabel}
                              aria-invalid={Boolean(noteErrors[row.id])}
                              aria-describedby={noteErrors[row.id] ? `note-err-${row.id}` : undefined}
                              placeholder={t.approvals.notePlaceholder}
                              value={notes[row.id] ?? ''}
                              onChange={(e) => {
                                setNotes((prev) => ({ ...prev, [row.id]: e.target.value }));
                                if (noteErrors[row.id]) {
                                  setNoteErrors((prev) => {
                                    const next = { ...prev };
                                    delete next[row.id];
                                    return next;
                                  });
                                }
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() => handleResolveSubmit(row.id)}
                            >
                              {t.approvals.actionLogCorrection}
                            </button>
                          </div>
                          {noteErrors[row.id] && (
                            <p id={`note-err-${row.id}`} className="field-error" role="alert">
                              {noteErrors[row.id]}
                            </p>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
