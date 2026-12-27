import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { CorrectionReasonCode, FlaggedDeparture } from '../types';

const MIN_NOTE_LEN = 10;

const REASON_CODES: CorrectionReasonCode[] = [
  'sync_delay',
  'emergency',
  'operator_missed',
  'unauthorized',
  'other',
];

function formatAuditTime(raw?: string): string {
  if (!raw) return '';
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

interface CorrectionDrawerProps {
  item: FlaggedDeparture | null;
  onClose: () => void;
  onSubmit: (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => Promise<void>;
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function CorrectionDrawer({ item, onClose, onSubmit }: CorrectionDrawerProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [reasonCode, setReasonCode] = useState<CorrectionReasonCode | ''>(item?.reasonCode ?? '');
  const [note, setNote] = useState(item?.correctionNote ?? '');
  const [reasonError, setReasonError] = useState('');
  const [noteError, setNoteError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  const status = item
    ? item.resolutionStatus ?? (item.resolved ? 'resolved' : 'open')
    : 'open';
  const isOpen = status === 'open';

  const statusLabel =
    status === 'escalated' ? 'Escalated' : status === 'resolved' ? 'Corrected' : 'Flagged';

  const submitOutcome = async (outcome: 'resolved' | 'escalated') => {
    if (!item) return;
    const cleanNote = note.trim();
    let valid = true;

    if (!reasonCode) {
      setReasonError('Select a cause before saving.');
      valid = false;
    } else {
      setReasonError('');
    }

    if (cleanNote.length < MIN_NOTE_LEN) {
      setNoteError(`Enter at least ${MIN_NOTE_LEN} characters explaining what happened.`);
      valid = false;
    } else {
      setNoteError('');
    }

    if (!valid || !reasonCode) return;

    setSubmitting(true);
    try {
      await onSubmit(item.id, outcome, reasonCode, cleanNote);
      onClose();
    } catch (err) {
      setNoteError(err instanceof Error ? err.message : 'Failed to save correction.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      aria-labelledby="drawer-trip-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => handleBackdropClick(e, onClose)}
    >
      {item && (
        <div className="drawer-shell">
          <div className="drawer-header">
            <h2 id="drawer-trip-title" className="dialog-title">
              {item.plateNo} · {statusLabel}
            </h2>
            <button type="button" className="dialog-close" aria-label="Close" onClick={onClose}>
              ×
            </button>
          </div>

          <div className="drawer-body">
            <dl className="detail-list">
              <div className="detail-row">
                <dt>Route</dt>
                <dd>{item.route}</dd>
              </div>
              <div className="detail-row">
                <dt>Departed</dt>
                <dd className="tabular">{item.departedAt}</dd>
              </div>
              <div className="detail-row">
                <dt>Driver</dt>
                <dd>{item.driverName}</dd>
              </div>
              <div className="detail-row">
                <dt>Approval code</dt>
                <dd className="mono">None issued</dd>
              </div>
              {item.flagReason && (
                <div className="detail-row">
                  <dt>Flag reason</dt>
                  <dd>{item.flagReason}</dd>
                </div>
              )}
            </dl>

            {isOpen ? (
              <div>
                <div className="form-group">
                  <label htmlFor="drawer-reason">What happened</label>
                  <select
                    id="drawer-reason"
                    name="reasonCode"
                    value={reasonCode}
                    aria-invalid={Boolean(reasonError)}
                    onChange={(e) => {
                      setReasonCode(e.target.value as CorrectionReasonCode | '');
                      if (reasonError) setReasonError('');
                    }}
                  >
                    <option value="">Select a cause</option>
                    {REASON_CODES.map((code) => (
                      <option key={code} value={code}>
                        {t.drawer.reasons[code]}
                      </option>
                    ))}
                  </select>
                  {reasonError && <p className="field-error" role="alert">{reasonError}</p>}
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <div className="label-row">
                    <label htmlFor="drawer-note">Correction note</label>
                    <span className={`char-hint${note.trim().length >= MIN_NOTE_LEN ? ' ok' : ''}`}>
                      {note.trim().length}/{MIN_NOTE_LEN} min
                    </span>
                  </div>
                  <textarea
                    id="drawer-note"
                    name="correctionNote"
                    rows={4}
                    autoComplete="off"
                    placeholder="Required"
                    value={note}
                    aria-invalid={Boolean(noteError)}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (noteError) setNoteError('');
                    }}
                  />
                  {noteError && <p className="field-error" role="alert">{noteError}</p>}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className={`audit-status-box ${status === 'escalated' ? 'escalated' : 'resolved'}`}>
                  <div className="audit-status-title">
                    {status === 'escalated' ? 'Escalated to Regional Manager' : 'Correction saved'}
                  </div>
                  {item.reviewedBy && (
                    <div className="audit-status-meta">
                      Recorded by {item.reviewedBy}
                      {item.reviewedAt ? ` · ${formatAuditTime(item.reviewedAt)}` : ''}
                    </div>
                  )}
                </div>

                {item.reasonCode && (
                  <div className="detail-row">
                    <dt style={{ fontSize: '0.74rem', fontWeight: 600, color: '#475569' }}>What happened</dt>
                    <dd style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: 2 }}>
                      {t.drawer.reasons[item.reasonCode]}
                    </dd>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                    Correction note
                  </div>
                  <div className="audit-note-box">{item.correctionNote}</div>
                </div>
              </div>
            )}
          </div>

          <div className="drawer-footer">
            {isOpen ? (
              <>
                <button type="button" className="btn btn-outline" onClick={onClose}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={submitting}
                  onClick={() => submitOutcome('escalated')}
                >
                  Escalate
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={submitting}
                  onClick={() => submitOutcome('resolved')}
                >
                  Save correction
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
