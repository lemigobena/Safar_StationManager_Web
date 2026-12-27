import { useState, type FormEvent } from 'react';
import { DEMO_MANAGER_EMAIL } from '../api/client';
import { useLanguage } from '../i18n/useLanguage';
import type { Language } from '../types';

const LANG_OPTIONS: Language[] = ['EN', 'AM', 'AO'];

interface LoginPageProps {
  onLogin: (email: string, password: string, remember: boolean) => Promise<void>;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const { lang, setLang, t } = useLanguage();
  const [email, setEmail] = useState(DEMO_MANAGER_EMAIL);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError(t.login.errorInvalidEmail);
      return;
    }
    if (password.length < 6) {
      setError(t.login.errorShortPassword);
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onLogin(trimmed, password, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-split">
      <div className="login-left">
        <div className="login-brand-wordmark">SAFAR</div>
        <div className="login-brand-tagline">Intercity departure management</div>
        <div className="login-brand-meta">Station Manager portal · Ministry of Logistics</div>
      </div>

      <div className="login-right">
        <div className="login-lang-corner">
          <div className="lang-pills" role="group" aria-label={t.languageLabel}>
            {LANG_OPTIONS.map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-pill${lang === code ? ' active' : ''}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <form className="login-form-box" onSubmit={handleSubmit} noValidate>
          <h1 className="login-heading">{lang === 'EN' ? 'Sign in' : t.login.submit}</h1>

          <div className="form-group">
            <label htmlFor="sm-email">{lang === 'EN' ? 'Email or phone' : t.login.emailLabel}</label>
            <input
              id="sm-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="+2519XXXXXXXX"
              aria-invalid={Boolean(error)}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="sm-pass">{t.login.passwordLabel}</label>
            <div className="password-field">
              <input
                id="sm-pass"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={Boolean(error)}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? t.login.hidePassword : t.login.showPassword}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary login-submit" disabled={submitting}>
            {submitting ? '…' : lang === 'EN' ? 'Sign in' : t.login.submit}
          </button>

          {error && (
            <div className="error-box" role="alert" style={{ marginTop: 14, marginBottom: 0 }}>
              <strong>{error}</strong>
            </div>
          )}

          <p className="login-hint">
            Demo account: <code>{DEMO_MANAGER_EMAIL}</code>
            <br />
            Password: <code>safar-manager-2026</code>
          </p>
        </form>
      </div>
    </div>
  );
}
