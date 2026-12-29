import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { AuditLogEntry } from '../types';

interface AuditTrailPageProps {
  logs: AuditLogEntry[];
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function humanAction(action: string, dict: Record<string, string>): string {
  if (dict[action]) return dict[action];
  return action
    .toLowerCase()
    .split('_')
    .map((word, idx) => (idx === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(' ');
}

function escapeCsv(value: string): string {
  return `"${value.replaceAll('"', '""')}"`;
}

export function AuditTrailPage({ logs }: AuditTrailPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const actionOptions = Array.from(new Set(logs.map((entry) => entry.action)));
  const query = search.trim().toLowerCase();

  const visibleLogs = logs.filter((entry) => {
    if (actionFilter !== 'all' && entry.action !== actionFilter) return false;
    if (!query) return true;
    const label = humanAction(entry.action, t.audit.actions).toLowerCase();
    return (
      label.includes(query) ||
      entry.action.toLowerCase().includes(query) ||
      entry.actorRole.toLowerCase().includes(query) ||
      entry.entityId.toLowerCase().includes(query)
    );
  });

  const handleExportCsv = () => {
    const header = ['Time', 'Actor', 'Action', 'Record ID'];
    const lines = visibleLogs.map((entry) => [
      escapeCsv(entry.createdAt),
      escapeCsv(entry.actorRole === 'STATION_MANAGER' ? t.audit.actorStationManager : entry.actorRole),
      escapeCsv(humanAction(entry.action, t.audit.actions)),
      escapeCsv(entry.entityId),
    ].join(','));
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `safar-station-audit-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.audit.title}</h1>
          <p className="page-subtitle">{t.audit.subtitle}</p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          disabled={visibleLogs.length === 0}
          onClick={handleExportCsv}
        >
          {t.audit.exportCsv}
        </button>
      </div>

      <div className="filters-row">
        <div className="filter-field search-field">
          <label htmlFor="audit-search">{t.audit.searchLabel}</label>
          <input
            id="audit-search"
            type="search"
            placeholder={t.audit.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="audit-action">{t.audit.actionFilterLabel}</label>
          <select
            id="audit-action"
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
          >
            <option value="all">{t.audit.allActions}</option>
            {actionOptions.map((action) => (
              <option key={action} value={action}>
                {humanAction(action, t.audit.actions)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.audit.tableTitle}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.audit.colTime}</th>
                <th>{t.audit.colActor}</th>
                <th>{t.audit.colAction}</th>
                <th>{t.audit.colRecord}</th>
              </tr>
            </thead>
            <tbody>
              {visibleLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-cell">
                    {t.audit.empty}
                  </td>
                </tr>
              ) : (
                visibleLogs.map((entry) => (
                  <tr key={entry.id}>
                    <td className="tabular nowrap">{formatTime(entry.createdAt)}</td>
                    <td>{entry.actorRole === 'STATION_MANAGER' ? t.audit.actorStationManager : entry.actorRole}</td>
                    <td>{humanAction(entry.action, t.audit.actions)}</td>
                    <td className="mono nowrap">{entry.entityId.slice(0, 8)}</td>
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
