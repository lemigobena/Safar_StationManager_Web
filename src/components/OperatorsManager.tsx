import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { Language, OperatorAccount } from '../types';

export interface OperatorsManagerProps {
  operators: OperatorAccount[];
  showHeader?: boolean;
  onAdd: (op: {
    name: string;
    email: string;
    phone: string;
    preferredLanguage?: Language;
    password?: string;
  }) => Promise<void>;
  onUpdate: (
    id: string,
    input: {
      name?: string;
      phone?: string;
      preferredLanguage?: Language;
      isActive?: boolean;
      suspendedReason?: string;
    },
  ) => Promise<void>;
  onResetPassword: (id: string, newPassword: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

const ETH_PHONE_RE = /^(?:\+251|0)[79]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  form?: string;
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s-]/g, '');
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function OperatorsManager({
  operators,
  showHeader = true,
  onAdd,
  onUpdate,
  onResetPassword,
  onRemove,
}: OperatorsManagerProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [toast, setToast] = useState('');

  // Add modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLang, setPreferredLang] = useState<Language>('EN');
  const [initialPassword, setInitialPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  // Detail drawer + sub-modals
  const [detailTarget, setDetailTarget] = useState<OperatorAccount | null>(null);
  const [editTarget, setEditTarget] = useState<OperatorAccount | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editLang, setEditLang] = useState<Language>('EN');
  const [editErrors, setEditErrors] = useState<FormErrors>({});

  const [resetTarget, setResetTarget] = useState<OperatorAccount | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [resetError, setResetError] = useState('');

  const [statusTarget, setStatusTarget] = useState<OperatorAccount | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [statusError, setStatusError] = useState('');

  const [removeTarget, setRemoveTarget] = useState<OperatorAccount | null>(null);
  const [removeError, setRemoveError] = useState('');

  const [submitting, setSubmitting] = useState(false);

  const addDialogRef = useRef<HTMLDialogElement>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const resetDialogRef = useRef<HTMLDialogElement>(null);
  const statusDialogRef = useRef<HTMLDialogElement>(null);
  const removeDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = (ref: React.RefObject<HTMLDialogElement | null>, open: boolean) => {
      const dialog = ref.current;
      if (!dialog) return;
      if (open && !dialog.open) dialog.showModal();
      if (!open && dialog.open) dialog.close();
    };
    sync(addDialogRef, isAddOpen);
    sync(detailDialogRef, Boolean(detailTarget));
    sync(editDialogRef, Boolean(editTarget));
    sync(resetDialogRef, Boolean(resetTarget));
    sync(statusDialogRef, Boolean(statusTarget));
    sync(removeDialogRef, Boolean(removeTarget));
  }, [isAddOpen, detailTarget, editTarget, resetTarget, statusTarget, removeTarget]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeCount = operators.filter((o) => o.isActive).length;
  const suspendedCount = operators.length - activeCount;
  const query = search.trim().toLowerCase();

  const visibleOperators = operators.filter((op) => {
    if (statusFilter === 'active' && !op.isActive) return false;
    if (statusFilter === 'suspended' && op.isActive) return false;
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
    setPreferredLang('EN');
    setInitialPassword('');
    setErrors({});
    setIsAddOpen(true);
  };

  const openEditModal = (op: OperatorAccount) => {
    setDetailTarget(null);
    setEditName(op.name);
    setEditPhone(op.phone);
    setEditLang(op.preferredLanguage ?? 'EN');
    setEditErrors({});
    setEditTarget(op);
  };

  const openResetModal = (op: OperatorAccount) => {
    setDetailTarget(null);
    setNewPassword('');
    setResetError('');
    setResetTarget(op);
  };

  const openStatusModal = (op: OperatorAccount) => {
    setDetailTarget(null);
    setSuspendReason('');
    setStatusError('');
    setStatusTarget(op);
  };

  const openRemoveModal = (op: OperatorAccount) => {
    setDetailTarget(null);
    setRemoveError('');
    setRemoveTarget(op);
  };

  const handleAddSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = normalizePhone(phone.trim());
    const nextErrors: FormErrors = {};

    if (cleanName.length < 2) nextErrors.name = t.operators.errorNameRequired;
    if (!EMAIL_RE.test(cleanEmail)) nextErrors.email = t.operators.errorEmailInvalid;
    else if (operators.some((op) => op.email.toLowerCase() === cleanEmail)) {
      nextErrors.email = t.operators.errorEmailExists;
    }
    if (!ETH_PHONE_RE.test(cleanPhone)) {
      nextErrors.phone = t.operators.errorPhoneInvalid;
    }
    if (initialPassword && initialPassword.length < 6) {
      nextErrors.password = t.users.errorShortPassword;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onAdd({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        preferredLanguage: preferredLang,
        ...(initialPassword ? { password: initialPassword } : {}),
      });
      setIsAddOpen(false);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : t.operators.errorCreateFailed });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    const cleanName = editName.trim();
    const cleanPhone = normalizePhone(editPhone.trim());
    const nextErrors: FormErrors = {};

    if (cleanName.length < 2) nextErrors.name = t.operators.errorNameRequired;
    if (!ETH_PHONE_RE.test(cleanPhone)) nextErrors.phone = t.operators.errorPhoneInvalid;

    if (Object.keys(nextErrors).length > 0) {
      setEditErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onUpdate(editTarget.id, {
        name: cleanName,
        phone: cleanPhone,
        preferredLanguage: editLang,
      });
      setEditTarget(null);
      setToast(t.users.toastOperatorUpdated);
    } catch (err) {
      setEditErrors({ form: err instanceof Error ? err.message : t.operators.errorUpdateFailed });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    if (newPassword.length < 6) {
      setResetError(t.users.errorShortPassword);
      return;
    }

    setSubmitting(true);
    setResetError('');
    try {
      await onResetPassword(resetTarget.id, newPassword);
      setResetTarget(null);
      setToast(t.users.toastPasswordReset);
    } catch (err) {
      setResetError(err instanceof Error ? err.message : t.operators.errorUpdateFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmStatus = async (e: FormEvent) => {
    e.preventDefault();
    if (!statusTarget) return;
    setSubmitting(true);
    setStatusError('');
    try {
      if (statusTarget.isActive) {
        await onUpdate(statusTarget.id, {
          isActive: false,
          ...(suspendReason.trim() ? { suspendedReason: suspendReason.trim() } : {}),
        });
      } else {
        await onUpdate(statusTarget.id, { isActive: true });
      }
      setStatusTarget(null);
      setToast(t.users.toastOperatorUpdated);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.operators.errorUpdateFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmRemove = async (e: FormEvent) => {
    e.preventDefault();
    if (!removeTarget) return;
    setSubmitting(true);
    setRemoveError('');
    try {
      await onRemove(removeTarget.id);
      setRemoveTarget(null);
      setToast(t.users.toastOperatorRemoved);
    } catch (err) {
      setRemoveError(err instanceof Error ? err.message : t.operators.errorUpdateFailed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {showHeader && (
        <div className="page-header">
          <div>
            <h1 className="page-title">{t.operators.title}</h1>
            <p className="page-subtitle">{t.operators.subtitle}</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openAddModal}>
            {t.operators.addBtn}
          </button>
        </div>
      )}

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(140px, 1fr))' }}>
        <div className="card">
          <div className="kpi-label">{t.operators.statTotal}</div>
          <div className="kpi-value">{operators.length}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.operators.statActive}</div>
          <div className="kpi-value">{activeCount}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.operators.statSuspended}</div>
          <div className="kpi-value">{suspendedCount}</div>
        </div>
      </div>

      <div className="filters-row" style={{ alignItems: 'flex-end' }}>
        <div className="filter-field search-field">
          <label htmlFor="op-search">{t.operators.searchLabel}</label>
          <input
            id="op-search"
            name="operatorSearch"
            type="search"
            placeholder={t.operators.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="op-status-filter">{t.operators.colStatus}</label>
          <select
            id="op-status-filter"
            name="operatorStatusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'suspended')}
          >
            <option value="all">{t.operators.filterAll}</option>
            <option value="active">{t.operators.filterActive}</option>
            <option value="suspended">{t.operators.filterSuspended}</option>
          </select>
        </div>
        {!showHeader && (
          <button type="button" className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={openAddModal}>
            {t.operators.addBtn}
          </button>
        )}
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.nav.operators}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.operators.colName}</th>
                <th>{t.operators.colPhone}</th>
                <th>{t.operators.colEmail}</th>
                <th>{t.operators.colStatus}</th>
                <th className="col-actions" />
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
                    <td className="mono nowrap">{op.phone}</td>
                    <td className="mono">{op.email}</td>
                    <td>
                      <span className={`badge ${op.isActive ? 'badge-active' : 'badge-locked'}`}>
                        {op.isActive ? t.operators.statusActive : t.operators.statusLocked}
                      </span>
                    </td>
                    <td className="col-actions">
                      <button type="button" className="btn-link" onClick={() => setDetailTarget(op)}>
                        {t.operators.actionView}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Operator Modal */}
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
            <h2 id="add-op-title" className="dialog-title">{t.operators.addModalTitle}</h2>
            <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setIsAddOpen(false)}>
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
              <label htmlFor="op-name">{t.operators.nameLabel}</label>
              <input
                id="op-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t.operators.namePlaceholder}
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
              <label htmlFor="op-email">{t.operators.colEmail}</label>
              <input
                id="op-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.operators.emailPlaceholder}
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
              <label htmlFor="op-phone">{t.operators.colPhone}</label>
              <input
                id="op-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.operators.phonePlaceholder}
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
              />
              {errors.phone && <p className="field-error" role="alert">{errors.phone}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="op-lang">{t.operators.preferredLangLabel}</label>
              <select
                id="op-lang"
                name="preferredLanguage"
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value as Language)}
              >
                <option value="EN">English</option>
                <option value="AM">አማርኛ (Amharic)</option>
                <option value="AO">Afaan Oromo</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="op-init-pass">{t.users.initialPasswordLabel}</label>
              <input
                id="op-init-pass"
                name="initialPassword"
                type="password"
                autoComplete="new-password"
                placeholder={t.users.initialPasswordPlaceholder}
                value={initialPassword}
                aria-invalid={Boolean(errors.password)}
                onChange={(e) => {
                  setInitialPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                }}
              />
              {errors.password && <p className="field-error" role="alert">{errors.password}</p>}
            </div>
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn btn-outline" onClick={() => setIsAddOpen(false)}>
              {t.operators.cancel}
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {t.operators.createAccountBtn}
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
                    {detailTarget.isActive ? t.operators.statusActive : t.operators.statusLocked}
                  </span>
                </div>
              </div>
              <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setDetailTarget(null)}>
                ×
              </button>
            </div>
            <div className="drawer-body">
              <dl className="detail-list">
                <div className="detail-row">
                  <dt>{t.operators.colEmail}</dt>
                  <dd className="mono">{detailTarget.email}</dd>
                </div>
                <div className="detail-row">
                  <dt>{t.operators.colPhone}</dt>
                  <dd className="mono">{detailTarget.phone}</dd>
                </div>
                <div className="detail-row">
                  <dt>{t.operators.preferredLangLabel}</dt>
                  <dd>{detailTarget.preferredLanguage ?? 'EN'}</dd>
                </div>
                {detailTarget.suspendedReason && (
                  <div className="detail-row">
                    <dt>{t.operators.suspensionReasonLabel}</dt>
                    <dd>{detailTarget.suspendedReason}</dd>
                  </div>
                )}
              </dl>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
                <button type="button" className="btn btn-outline" onClick={() => openEditModal(detailTarget)}>
                  {t.users.actionEdit}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => openResetModal(detailTarget)}>
                  {t.users.actionResetPassword}
                </button>
              </div>
            </div>
            <div className="drawer-footer" style={{ flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ${detailTarget.isActive ? 'btn-danger-solid' : 'btn-primary'}`}
                onClick={() => openStatusModal(detailTarget)}
              >
                {detailTarget.isActive ? t.operators.actionSuspendOperator : t.operators.actionReactivateOperator}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => openRemoveModal(detailTarget)}>
                {t.operators.actionRemove}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setDetailTarget(null)}>
                {t.operators.close}
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* Edit Operator Modal */}
      <dialog
        ref={editDialogRef}
        aria-labelledby="edit-op-title"
        onCancel={(e) => {
          e.preventDefault();
          setEditTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setEditTarget(null))}
      >
        {editTarget && (
          <form onSubmit={handleEditSubmit} noValidate>
            <div className="dialog-header">
              <h2 id="edit-op-title" className="dialog-title">{t.users.editOperatorTitle}</h2>
              <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setEditTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              {editErrors.form && <div className="error-box" role="alert">{editErrors.form}</div>}
              <div className="form-group">
                <label htmlFor="edit-op-name">{t.operators.nameLabel}</label>
                <input
                  id="edit-op-name"
                  name="editName"
                  type="text"
                  value={editName}
                  onChange={(e) => {
                    setEditName(e.target.value);
                    if (editErrors.name) setEditErrors((p) => ({ ...p, name: undefined }));
                  }}
                />
                {editErrors.name && <p className="field-error" role="alert">{editErrors.name}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="edit-op-phone">{t.operators.colPhone}</label>
                <input
                  id="edit-op-phone"
                  name="editPhone"
                  type="tel"
                  value={editPhone}
                  onChange={(e) => {
                    setEditPhone(e.target.value);
                    if (editErrors.phone) setEditErrors((p) => ({ ...p, phone: undefined }));
                  }}
                />
                {editErrors.phone && <p className="field-error" role="alert">{editErrors.phone}</p>}
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="edit-op-lang">{t.operators.preferredLangLabel}</label>
                <select
                  id="edit-op-lang"
                  name="editLang"
                  value={editLang}
                  onChange={(e) => setEditLang(e.target.value as Language)}
                >
                  <option value="EN">English</option>
                  <option value="AM">አማርኛ (Amharic)</option>
                  <option value="AO">Afaan Oromo</option>
                </select>
              </div>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setEditTarget(null)}>
                {t.operators.cancel}
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {t.users.editSaveBtn}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {/* Reset Operator Password Modal */}
      <dialog
        ref={resetDialogRef}
        aria-labelledby="reset-op-title"
        onCancel={(e) => {
          e.preventDefault();
          setResetTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setResetTarget(null))}
      >
        {resetTarget && (
          <form onSubmit={handleResetSubmit} noValidate>
            <div className="dialog-header">
              <h2 id="reset-op-title" className="dialog-title">{t.users.resetPasswordTitle(resetTarget.name)}</h2>
              <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setResetTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="reset-op-pass">{t.users.resetPasswordLabel}</label>
                <input
                  id="reset-op-pass"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder={t.users.resetPasswordPlaceholder}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (resetError) setResetError('');
                  }}
                />
                {resetError && <p className="field-error" role="alert">{resetError}</p>}
              </div>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setResetTarget(null)}>
                {t.operators.cancel}
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {t.users.resetPasswordBtn}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {/* Suspend / Reactivate Confirmation Modal */}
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
                {statusTarget.isActive
                  ? t.operators.suspendConfirmTitle(statusTarget.name)
                  : t.operators.reactivateConfirmTitle(statusTarget.name)}
              </h2>
              <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setStatusTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              {statusError && <div className="error-box" role="alert">{statusError}</div>}
              <p className="dialog-text">
                {statusTarget.isActive
                  ? t.operators.suspendConfirmBody
                  : t.operators.reactivateConfirmBody}
              </p>
              {statusTarget.isActive && (
                <div className="form-group" style={{ marginTop: 14, marginBottom: 0 }}>
                  <label htmlFor="op-suspend-reason">{t.operators.reasonLabel}</label>
                  <input
                    id="op-suspend-reason"
                    name="suspendReason"
                    type="text"
                    autoComplete="off"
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
                disabled={submitting}
                className={`btn ${statusTarget.isActive ? 'btn-danger-solid' : 'btn-primary'}`}
              >
                {statusTarget.isActive ? t.operators.actionSuspendOperator : t.operators.actionReactivateOperator}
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
          <form onSubmit={handleConfirmRemove}>
            <div className="dialog-header">
              <h2 id="remove-op-title" className="dialog-title">{t.operators.removeModalTitle}</h2>
              <button type="button" className="dialog-close" aria-label={t.operators.close} onClick={() => setRemoveTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              {removeError && <div className="error-box" role="alert">{removeError}</div>}
              <p className="dialog-text">{t.operators.removeModalBody(removeTarget.name)}</p>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setRemoveTarget(null)}>
                {t.operators.cancel}
              </button>
              <button type="submit" disabled={submitting} className="btn btn-danger-solid">
                {t.operators.confirmRemove}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

