import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import type { OperatorAccount } from '../types';

interface OperatorsPageProps {
  operators: OperatorAccount[];
  onAdd: (op: Omit<OperatorAccount, 'id' | 'isActive' | 'suspendedReason'>) => Promise<void>;
  onToggleStatus: (id: string, isActive: boolean, reason?: string) => Promise<void>;
}

const ETH_PHONE_RE = /^(?:\+251|0)[79]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  form?: string;
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s-]/g, '');
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function OperatorsPage({ operators, onAdd, onToggleStatus }: OperatorsPageProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLang, setPreferredLang] = useState('English');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const [detailTarget, setDetailTarget] = useState<OperatorAccount | null>(null);
  const [statusTarget, setStatusTarget] = useState<OperatorAccount | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [statusError, setStatusError] = useState('');

  const addDialogRef = useRef<HTMLDialogElement>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const statusDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = addDialogRef.current;
    if (!dialog) return;
    if (isAddOpen && !dialog.open) dialog.showModal();
    if (!isAddOpen && dialog.open) dialog.close();
  }, [isAddOpen]);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (detailTarget && !dialog.open) dialog.showModal();
    if (!detailTarget && dialog.open) dialog.close();
  }, [detailTarget]);

  useEffect(() => {
    const dialog = statusDialogRef.current;
    if (!dialog) return;
    if (statusTarget && !dialog.open) dialog.showModal();
    if (!statusTarget && dialog.open) dialog.close();
  }, [statusTarget]);

  const openAddModal = () => {
    setName('');
    setEmail('');
    setPhone('');
    setPreferredLang('English');
    setErrors({});
    setIsAddOpen(true);
  };

  const handleAddSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = normalizePhone(phone.trim());
    const nextErrors: FormErrors = {};

    if (cleanName.length < 2) nextErrors.name = 'Enter full name (at least 2 characters).';
    if (!EMAIL_RE.test(cleanEmail)) nextErrors.email = 'Enter a valid email address.';
    else if (operators.some((op) => op.email.toLowerCase() === cleanEmail)) {
      nextErrors.email = 'An operator with this email already exists.';
    }
    if (!ETH_PHONE_RE.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid Ethiopian phone number (e.g. +251911223344).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onAdd({ name: cleanName, email: cleanEmail, phone: cleanPhone });
      setIsAddOpen(false);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Failed to create operator.' });
    } finally {
      setSubmitting(false);
    }
  };

  const openStatusModal = (op: OperatorAccount) => {
    setDetailTarget(null);
    setSuspendReason('');
    setStatusError('');
    setStatusTarget(op);
  };

  const handleConfirmStatus = async (e: FormEvent) => {
    e.preventDefault();
    if (!statusTarget) return;
    setSubmitting(true);
    setStatusError('');
    try {
      if (statusTarget.isActive) {
        await onToggleStatus(statusTarget.id, false, suspendReason.trim() || undefined);
      } else {
        await onToggleStatus(statusTarget.id, true);
      }
      setStatusTarget(null);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Failed to update operator status.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station operators</h1>
          <p className="page-subtitle">Accounts that can approve departures at this station</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          Add operator
        </button>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Operators</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Operator</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Status</th>
                <th className="col-actions" />
              </tr>
            </thead>
            <tbody>
              {operators.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    No operators assigned to this station yet.
                  </td>
                </tr>
              ) : (
                operators.map((op) => (
                  <tr key={op.id}>
                    <td>
                      <div className="cell-primary">{op.name}</div>
                      {!op.isActive && op.suspendedReason && (
                        <div className="cell-subtext">{op.suspendedReason}</div>
                      )}
                    </td>
                    <td className="mono nowrap">{op.phone}</td>
                    <td className="mono">{op.email}</td>
                    <td>
                      <span className={`badge ${op.isActive ? 'badge-active' : 'badge-locked'}`}>
                        {op.isActive ? 'Active' : 'Locked'}
                      </span>
                    </td>
                    <td className="col-actions">
                      <button type="button" className="btn-link" onClick={() => setDetailTarget(op)}>
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Station Operator Modal — exact Figma layout */}
      <dialog
        ref={addDialogRef}
        aria-labelledby="add-op-title"
        onCancel={(e) => {
          e.preventDefault();
          setIsAddOpen(false);
        }}
        onClick={(e) => handleBackdropClick(e, () => setIsAddOpen(false))}
      >
        <form onSubmit={handleAddSubmit} noValidate>
          <div className="dialog-header">
            <h2 id="add-op-title" className="dialog-title">Add station operator</h2>
            <button type="button" className="dialog-close" aria-label="Close" onClick={() => setIsAddOpen(false)}>
              ×
            </button>
          </div>
          <div className="dialog-body">
            {errors.form && (
              <div className="error-box" role="alert">
                {errors.form}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="op-name">Full name</label>
              <input
                id="op-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter full name"
                value={name}
                aria-invalid={Boolean(errors.name)}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
              />
              {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="op-email">Email</label>
              <input
                id="op-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                aria-invalid={Boolean(errors.email)}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
              />
              {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="op-phone">Phone</label>
              <input
                id="op-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+2519XXXXXXXX"
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
              />
              {errors.phone && <p className="field-error" role="alert">{errors.phone}</p>}
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="op-lang">Preferred language</label>
              <select
                id="op-lang"
                name="preferredLanguage"
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value)}
              >
                <option value="English">English</option>
                <option value="Amharic">አማርኛ (Amharic)</option>
                <option value="Afaan Oromo">Afaan Oromo</option>
              </select>
            </div>
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn btn-outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              Create account
            </button>
          </div>
        </form>
      </dialog>

      {/* Operator Detail Drawer */}
      <dialog
        ref={detailDialogRef}
        className="drawer-dialog"
        aria-labelledby="op-detail-title"
        onCancel={(e) => {
          e.preventDefault();
          setDetailTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setDetailTarget(null))}
      >
        {detailTarget && (
          <div className="drawer-shell">
            <div className="drawer-header">
              <div>
                <h2 id="op-detail-title" className="dialog-title">{detailTarget.name}</h2>
                <div style={{ marginTop: 6 }}>
                  <span className={`badge ${detailTarget.isActive ? 'badge-active' : 'badge-locked'}`}>
                    {detailTarget.isActive ? 'Active' : 'Locked'}
                  </span>
                </div>
              </div>
              <button type="button" className="dialog-close" aria-label="Close" onClick={() => setDetailTarget(null)}>
                ×
              </button>
            </div>
            <div className="drawer-body">
              <dl className="detail-list">
                <div className="detail-row">
                  <dt>Email</dt>
                  <dd className="mono">{detailTarget.email}</dd>
                </div>
                <div className="detail-row">
                  <dt>Phone</dt>
                  <dd className="mono">{detailTarget.phone}</dd>
                </div>
                {detailTarget.suspendedReason && (
                  <div className="detail-row">
                    <dt>Suspension reason</dt>
                    <dd>{detailTarget.suspendedReason}</dd>
                  </div>
                )}
              </dl>
            </div>
            <div className="drawer-footer">
              <button
                type="button"
                className={`btn ${detailTarget.isActive ? 'btn-danger-solid' : 'btn-primary'}`}
                onClick={() => openStatusModal(detailTarget)}
              >
                {detailTarget.isActive ? 'Suspend operator' : 'Reactivate operator'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setDetailTarget(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* Suspend / Reactivate Confirmation Modal — exact Figma danger style */}
      <dialog
        ref={statusDialogRef}
        aria-labelledby="status-op-title"
        onCancel={(e) => {
          e.preventDefault();
          setStatusTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setStatusTarget(null))}
      >
        {statusTarget && (
          <form onSubmit={handleConfirmStatus}>
            <div className="dialog-header">
              <h2 id="status-op-title" className="dialog-title">
                {statusTarget.isActive ? `Suspend ${statusTarget.name}?` : `Reactivate ${statusTarget.name}?`}
              </h2>
              <button type="button" className="dialog-close" aria-label="Close" onClick={() => setStatusTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              {statusError && (
                <div className="error-box" role="alert">
                  {statusError}
                </div>
              )}
              <p className="dialog-text">
                {statusTarget.isActive
                  ? 'They lose access to this station immediately. Past records and audit history are kept.'
                  : 'Their operator access to this station will be restored immediately.'}
              </p>
              {statusTarget.isActive && (
                <div className="form-group" style={{ marginTop: 14, marginBottom: 0 }}>
                  <label htmlFor="op-suspend-reason">Reason</label>
                  <input
                    id="op-suspend-reason"
                    name="suspendReason"
                    type="text"
                    autoComplete="off"
                    placeholder="Enter a reason"
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                  />
                </div>
              )}
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setStatusTarget(null)}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={`btn ${statusTarget.isActive ? 'btn-danger-solid' : 'btn-primary'}`}
              >
                {statusTarget.isActive ? 'Suspend operator' : 'Reactivate operator'}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
