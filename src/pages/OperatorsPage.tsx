import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { OperatorAccount } from '../types';

type StatusFilter = 'all' | 'active' | 'suspended';

interface OperatorsPageProps {
  operators: OperatorAccount[];
  onAdd: (op: Omit<OperatorAccount, 'id' | 'isActive' | 'suspendedReason'>) => void;
  onToggleStatus: (id: string, isActive: boolean, reason?: string) => void;
  onDelete: (id: string) => void;
}

const ETH_PHONE_RE = /^(?:\+251|0)[79]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s-]/g, '');
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function OperatorsPage({ operators, onAdd, onToggleStatus, onDelete }: OperatorsPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [statusTarget, setStatusTarget] = useState<OperatorAccount | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [removeTarget, setRemoveTarget] = useState<OperatorAccount | null>(null);

  const addDialogRef = useRef<HTMLDialogElement>(null);
  const statusDialogRef = useRef<HTMLDialogElement>(null);
  const removeDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = addDialogRef.current;
    if (!dialog) return;
    if (isAddOpen && !dialog.open) dialog.showModal();
    if (!isAddOpen && dialog.open) dialog.close();
  }, [isAddOpen]);

  useEffect(() => {
    const dialog = statusDialogRef.current;
    if (!dialog) return;
    if (statusTarget && !dialog.open) dialog.showModal();
    if (!statusTarget && dialog.open) dialog.close();
  }, [statusTarget]);

  useEffect(() => {
    const dialog = removeDialogRef.current;
    if (!dialog) return;
    if (removeTarget && !dialog.open) dialog.showModal();
    if (!removeTarget && dialog.open) dialog.close();
  }, [removeTarget]);

  const activeCount = operators.filter((o) => o.isActive).length;
  const suspendedCount = operators.length - activeCount;

  const query = search.trim().toLowerCase();
  const visibleOperators = operators.filter((op) => {
    if (filter === 'active' && !op.isActive) return false;
    if (filter === 'suspended' && op.isActive) return false;
    if (!query) return true;
    return (
      op.name.toLowerCase().includes(query) ||
      op.email.toLowerCase().includes(query) ||
      op.phone.toLowerCase().includes(query)
    );
  });

  const openAddModal = () => {
    setName('');
    setEmail('');
    setPhone('');
    setErrors({});
    setIsAddOpen(true);
  };

  const closeAddModal = () => {
    setIsAddOpen(false);
    setErrors({});
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = normalizePhone(phone.trim());
    const nextErrors: FormErrors = {};

    if (cleanName.length < 2) {
      nextErrors.name = t.operators.errorNameRequired;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      nextErrors.email = t.operators.errorEmailInvalid;
    } else if (operators.some((op) => op.email.toLowerCase() === cleanEmail)) {
      nextErrors.email = t.operators.errorEmailExists;
    }
    if (!ETH_PHONE_RE.test(cleanPhone)) {
      nextErrors.phone = t.operators.errorPhoneInvalid;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onAdd({ name: cleanName, email: cleanEmail, phone: cleanPhone });
    closeAddModal();
  };

  const openStatusModal = (op: OperatorAccount) => {
    setSuspendReason('');
    setStatusTarget(op);
  };

  const handleConfirmStatus = (e: FormEvent) => {
    e.preventDefault();
    if (!statusTarget) return;
    if (statusTarget.isActive) {
      onToggleStatus(statusTarget.id, false, suspendReason.trim() || undefined);
    } else {
      onToggleStatus(statusTarget.id, true);
    }
    setStatusTarget(null);
  };

  const handleConfirmRemove = () => {
    if (!removeTarget) return;
    onDelete(removeTarget.id);
    setRemoveTarget(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.operators.title}</h1>
          <p className="page-subtitle">{t.operators.subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          <span aria-hidden="true">+</span>
          {t.operators.addBtn}
        </button>
      </div>

      <div className="stat-strip">
        <div className="stat-chip">
          <span className="stat-chip-label">{t.operators.statTotal}</span>
          <strong className="stat-chip-value tabular">{operators.length}</strong>
        </div>
        <div className="stat-chip stat-chip-active">
          <span className="stat-chip-label">{t.operators.statActive}</span>
          <strong className="stat-chip-value tabular">{activeCount}</strong>
        </div>
        <div className="stat-chip stat-chip-suspended">
          <span className="stat-chip-label">{t.operators.statSuspended}</span>
          <strong className="stat-chip-value tabular">{suspendedCount}</strong>
        </div>
      </div>

      <div className="card section-card">
        <div className="toolbar">
          <input
            id="op-search"
            name="operatorSearch"
            type="search"
            className="search-input"
            aria-label={t.operators.searchLabel}
            placeholder={t.operators.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-pills" role="group" aria-label={t.operators.colStatus}>
            {(
              [
                ['all', t.operators.filterAll],
                ['active', t.operators.filterActive],
                ['suspended', t.operators.filterSuspended],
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

        <div tabIndex={0} role="region" aria-label={t.operators.title} className="table-wrapper table-embedded">
          <table>
            <thead>
              <tr>
                <th>{t.operators.colName}</th>
                <th>{t.operators.colEmail}</th>
                <th>{t.operators.colPhone}</th>
                <th>{t.operators.colStatus}</th>
                <th className="col-actions">{t.operators.colActions}</th>
              </tr>
            </thead>
            <tbody>
              {visibleOperators.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    {operators.length === 0 ? t.operators.emptyAll : t.operators.emptyFiltered}
                  </td>
                </tr>
              ) : (
                visibleOperators.map((op) => (
                  <tr key={op.id}>
                    <td>
                      <div className="cell-primary">{op.name}</div>
                      {!op.isActive && op.suspendedReason && (
                        <div className="cell-subtext">{op.suspendedReason}</div>
                      )}
                    </td>
                    <td className="mono">{op.email}</td>
                    <td className="mono">{op.phone}</td>
                    <td>
                      <span className={`badge ${op.isActive ? 'badge-approved' : 'badge-flagged'}`}>
                        {op.isActive ? t.operators.statusActive : t.operators.statusSuspended}
                      </span>
                    </td>
                    <td>
                      <div className="action-group">
                        <button
                          type="button"
                          className={`btn btn-sm ${op.isActive ? 'btn-amber-outline' : 'btn-outline'}`}
                          onClick={() => openStatusModal(op)}
                        >
                          {op.isActive ? t.operators.actionSuspend : t.operators.actionReactivate}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => setRemoveTarget(op)}
                        >
                          {t.operators.actionRemove}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Operator Modal */}
      <dialog
        ref={addDialogRef}
        aria-labelledby="add-op-title"
        onCancel={(e) => {
          e.preventDefault();
          closeAddModal();
        }}
        onClick={(e) => handleBackdropClick(e, closeAddModal)}
      >
        <form onSubmit={handleAddSubmit} noValidate>
          <div className="dialog-header">
            <div>
              <h2 id="add-op-title" className="dialog-title">{t.operators.addModalTitle}</h2>
              <p className="dialog-subtitle">{t.operators.addModalSubtitle}</p>
            </div>
            <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={closeAddModal}>
              ×
            </button>
          </div>

          <div className="dialog-body">
            <div className="form-group">
              <label htmlFor="op-name">{t.operators.nameLabel}</label>
              <input
                id="op-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t.operators.namePlaceholder}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'op-name-err' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && (
                <p id="op-name-err" className="field-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="op-email">{t.operators.emailLabel}</label>
              <input
                id="op-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.operators.emailPlaceholder}
                value={email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'op-email-err' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              {errors.email && (
                <p id="op-email-err" className="field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="op-phone">{t.operators.phoneLabel}</label>
              <input
                id="op-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.operators.phonePlaceholder}
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'op-phone-err' : undefined}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
              />
              {errors.phone && (
                <p id="op-phone-err" className="field-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="dialog-actions">
            <button type="button" className="btn btn-outline" onClick={closeAddModal}>
              {t.operators.cancel}
            </button>
            <button type="submit" className="btn btn-primary">
              {t.operators.createBtn}
            </button>
          </div>
        </form>
      </dialog>

      {/* Suspend / Reactivate Modal */}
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
                {statusTarget.isActive ? t.operators.suspendModalTitle : t.operators.reactivateModalTitle}
              </h2>
              <button
                type="button"
                className="dialog-close"
                aria-label={t.operators.close}
                onClick={() => setStatusTarget(null)}
              >
                ×
              </button>
            </div>
            <div className="dialog-body">
              <p className="dialog-text">
                {statusTarget.isActive
                  ? t.operators.suspendModalBody(statusTarget.name)
                  : t.operators.reactivateModalBody(statusTarget.name)}
              </p>
              {statusTarget.isActive && (
                <div className="form-group" style={{ marginTop: 14, marginBottom: 0 }}>
                  <label htmlFor="op-suspend-reason">{t.operators.reasonLabel}</label>
                  <textarea
                    id="op-suspend-reason"
                    name="suspendReason"
                    rows={3}
                    placeholder={t.operators.reasonPlaceholder}
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                  />
                </div>
              )}
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setStatusTarget(null)}>
                {t.operators.cancel}
              </button>
              <button
                type="submit"
                className={`btn ${statusTarget.isActive ? 'btn-amber' : 'btn-primary'}`}
              >
                {statusTarget.isActive ? t.operators.confirmSuspend : t.operators.confirmReactivate}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {/* Remove Operator Confirmation Modal */}
      <dialog
        ref={removeDialogRef}
        aria-labelledby="remove-op-title"
        onCancel={(e) => {
          e.preventDefault();
          setRemoveTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setRemoveTarget(null))}
      >
        {removeTarget && (
          <div>
            <div className="dialog-header">
              <h2 id="remove-op-title" className="dialog-title">{t.operators.removeModalTitle}</h2>
              <button
                type="button"
                className="dialog-close"
                aria-label={t.operators.close}
                onClick={() => setRemoveTarget(null)}
              >
                ×
              </button>
            </div>
            <div className="dialog-body">
              <p className="dialog-text">{t.operators.removeModalBody(removeTarget.name)}</p>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setRemoveTarget(null)}>
                {t.operators.cancel}
              </button>
              <button type="button" className="btn btn-danger-solid" onClick={handleConfirmRemove}>
                {t.operators.confirmRemove}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
