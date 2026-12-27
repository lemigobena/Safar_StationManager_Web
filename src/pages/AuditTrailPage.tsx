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

function humanAction(action: string): string {
  return action
    .toLowerCase()
    .split('_')
    .map((word, idx) => (idx === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(' ');
}

export function AuditTrailPage({ logs }: AuditTrailPageProps) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit trail</h1>
          <p className="page-subtitle">Read only. Entries cannot be edited or deleted.</p>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Station events</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Record</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-cell">
                    No station audit events recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((entry) => (
                  <tr key={entry.id}>
                    <td className="tabular nowrap">{formatTime(entry.createdAt)}</td>
                    <td>{entry.actorRole === 'STATION_MANAGER' ? 'Station manager' : entry.actorRole}</td>
                    <td>{humanAction(entry.action)}</td>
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

