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

interface CorrectionDrawerProps {
  item: FlaggedDeparture | null;
  onClose: () => void;
  onSubmit: (
    id: string,
    outcome: 'resolved' | 'escalated',
    reasonCode: CorrectionReasonCode,
    note: string,
  ) => void;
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

  const badgeClass =
    status === 'escalated'
      ? 'badge-pending'
      : status === 'resolved'
        ? 'badge-approved'
        : 'badge-flagged';

  const badgeLabel =
    status === 'escalated'
      ? t.approvals.statusEscalated
      : status === 'resolved'
        ? t.approvals.statusResolved
        : t.approvals.statusFlagged;

  const submitOutcome = (outcome: 'resolved' | 'escalated') => {
    if (!item) return;
    const cleanNote = note.trim();
    let valid = true;

    if (!reasonCode) {
      setReasonError(t.drawer.errorReasonRequired);
      valid = false;
    } else {
      setReasonError('');
    }

    if (cleanNote.length < MIN_NOTE_LEN) {
      setNoteError(t.drawer.errorNoteMin(MIN_NOTE_LEN));
      valid = false;
    } else {
      setNoteError('');
    }

    if (!valid || !reasonCode) return;
    onSubmit(item.id, outcome, reasonCode, cleanNote);
    onClose();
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
            <div>
              <div className="drawer-title-row">
                <h2 id="drawer-trip-title" className="dialog-title mono nowrap">
                  {item.tripId}
                </h2>
                <span className={`badge ${badgeClass}`}>{badgeLabel}</span>
              </div>
              <p className="dialog-subtitle">
                {isOpen ? t.drawer.subtitleOpen : t.drawer.subtitleAudit}
              </p>
            </div>
            <button
              type="button"
              className="dialog-close"
              aria-label={t.drawer.close}
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="drawer-body">
            <div className="drawer-meta-card">
              <dl className="detail-grid">
                <div className="detail-item">
                  <dt>{t.drawer.routeLabel}</dt>
                  <dd>{item.route}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drawer.driverLabel}</dt>
                  <dd>{item.driverName}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drawer.plateLabel}</dt>
                  <dd className="mono">{item.plateNo}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drawer.departedLabel}</dt>
                  <dd className="tabular">{item.departedAt}</dd>
                </div>
              </dl>
            </div>

            {isOpen ? (
              <div className="drawer-form">
                <div className="form-group">
                  <label htmlFor="drawer-reason">{t.drawer.reasonLabel}</label>
                  <select
                    id="drawer-reason"
                    name="reasonCode"
                    value={reasonCode}
                    aria-invalid={Boolean(reasonError)}
                    aria-describedby={reasonError ? 'drawer-reason-err' : undefined}
                    onChange={(e) => {
                      setReasonCode(e.target.value as CorrectionReasonCode | '');
                      if (reasonError) setReasonError('');
                    }}
                  >
                    <option value="">{t.drawer.reasonPlaceholder}</option>
                    {REASON_CODES.map((code) => (
                      <option key={code} value={code}>
                        {t.drawer.reasons[code]}
                      </option>
                    ))}
                  </select>
                  {reasonError && (
                    <p id="drawer-reason-err" className="field-error" role="alert">
                      {reasonError}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <div className="label-row">
                    <label htmlFor="drawer-note">{t.drawer.noteLabel}</label>
                    <span className={`char-hint${note.trim().length >= MIN_NOTE_LEN ? ' ok' : ''}`}>
                      {t.drawer.charCount(note.trim().length, MIN_NOTE_LEN)}
                    </span>
                  </div>
                  <textarea
                    id="drawer-note"
                    name="correctionNote"
                    rows={5}
                    autoComplete="off"
                    placeholder={t.drawer.notePlaceholder}
                    value={note}
                    aria-invalid={Boolean(noteError)}
                    aria-describedby={noteError ? 'drawer-note-err' : undefined}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (noteError) setNoteError('');
                    }}
                  />
                  {noteError && (
                    <p id="drawer-note-err" className="field-error" role="alert">
                      {noteError}
                    </p>
                  )}
                </div>

                <p className="audit-notice">{t.drawer.auditNotice}</p>
              </div>
            ) : (
              <div className="drawer-audit">
                <div className={`audit-status-box ${status === 'escalated' ? 'escalated' : 'resolved'}`}>
                  <div className="audit-status-title">
                    {status === 'escalated'
                      ? t.drawer.auditEscalatedTitle
                      : t.drawer.auditResolvedTitle}
                  </div>
                  {item.reviewedBy && item.reviewedAt && (
                    <div className="audit-status-meta">
                      {t.drawer.auditMeta(item.reviewedBy, item.reviewedAt)}
                    </div>
                  )}
                </div>

                {item.reasonCode && (
                  <div className="audit-field">
                    <div className="audit-field-label">{t.drawer.reasonLabel}</div>
                    <div className="audit-field-value">{t.drawer.reasons[item.reasonCode]}</div>
                  </div>
                )}

                <div className="audit-field">
                  <div className="audit-field-label">{t.drawer.noteLabel}</div>
                  <div className="audit-field-value audit-note-box">{item.correctionNote}</div>
                </div>
              </div>
            )}
          </div>

          <div className="drawer-footer">
            {isOpen ? (
              <>
                <button type="button" className="btn btn-outline" onClick={onClose}>
                  {t.drawer.cancel}
                </button>
                <div className="drawer-footer-actions">
                  <button
                    type="button"
                    className="btn btn-amber-outline"
                    onClick={() => submitOutcome('escalated')}
                  >
                    {t.drawer.btnEscalate}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => submitOutcome('resolved')}
                  >
                    {t.drawer.btnResolve}
                  </button>
                </div>
              </>
            ) : (
              <button type="button" className="btn btn-primary" onClick={onClose}>
                {t.drawer.close}
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
