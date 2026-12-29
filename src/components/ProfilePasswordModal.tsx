import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';

interface ProfilePasswordModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (currentPassword: string, newPassword: string) => Promise<void>;
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function ProfilePasswordModal({ open, onClose, onSubmit }: ProfilePasswordModalProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setError('');
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setError(t.login.errorPasswordRequired);
      return;
    }
    if (newPassword.length < 6) {
      setError(t.profile.errorShort);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t.profile.errorMismatch);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit(currentPassword, newPassword);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.profile.errorFailed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="profile-pw-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => handleBackdropClick(e, onClose)}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="dialog-header">
          <div>
            <h2 id="profile-pw-title" className="dialog-title">{t.profile.title}</h2>
            <p className="dialog-subtitle">{t.profile.subtitle}</p>
          </div>
          <button type="button" className="dialog-close" aria-label={t.profile.close} onClick={onClose}>
            ×
          </button>
        </div>
        <div className="dialog-body">
          {error && <div className="error-box" role="alert">{error}</div>}
          <div className="form-group">
            <label htmlFor="mgr-cur-pass">{t.profile.currentPasswordLabel}</label>
            <input
              id="mgr-cur-pass"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="mgr-new-pass">{t.profile.newPasswordLabel}</label>
            <input
              id="mgr-new-pass"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="mgr-conf-pass">{t.profile.confirmPasswordLabel}</label>
            <input
              id="mgr-conf-pass"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="dialog-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            {t.profile.cancel}
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {t.profile.saveBtn}
          </button>
        </div>
      </form>
    </dialog>
  );
}

