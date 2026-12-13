import { useState } from 'react';
import type { FlaggedDeparture } from '../types';

interface ApprovalsPageProps {
  flagged: FlaggedDeparture[];
  onResolve: (id: string, note: string) => void;
}

export function ApprovalsPage({ flagged, onResolve }: ApprovalsPageProps) {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Flagged Unapproved Departures</h1>
          <p className="page-subtitle">Record post-departure corrections and append immutable audit entries</p>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="flg-cap" className="table-wrapper">
        <table>
          <caption id="flg-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Flagged Departures</caption>
          <thead><tr><th>Trip</th><th>Route</th><th>Driver / Plate</th><th>Status</th><th>Correction</th></tr></thead>
          <tbody>
            {flagged.map((f) => (
              <tr key={f.id}>
                <td className="mono">{f.tripId}</td>
                <td><strong>{f.route}</strong><div style={{ fontSize: '0.78rem', color: '#475569' }}>{f.departedAt}</div></td>
                <td>{f.driverName} <span className="mono">({f.plateNo})</span></td>
                <td><span className={`badge ${f.resolved ? 'badge-approved' : 'badge-flagged'}`}>{f.resolved ? 'Resolved' : 'Flagged'}</span></td>
                <td>
                  {f.resolved ? (
                    <span style={{ fontSize: '0.84rem', color: '#475569' }}>{f.correctionNote}</span>
                  ) : (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        aria-label="Correction note"
                        placeholder="Post-departure note..."
                        value={notes[f.id] ?? ''}
                        onChange={(e) => setNotes((p) => ({ ...p, [f.id]: e.target.value }))}
                      />
                      <button type="button" className="btn btn-primary" onClick={() => onResolve(f.id, notes[f.id] || 'Reviewed by Station Manager')}>
                        Log Correction
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
