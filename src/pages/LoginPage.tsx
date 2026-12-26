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
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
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
      await onLogin(trimmed, password, remember);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <div className="login-top">
          <div className="brand login-brand">
            <div className="brand-mark">S</div>
            <div>
              <div className="brand-name">SAFAR</div>
              <div className="brand-role">{t.portalSubtitle}</div>
            </div>
          </div>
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

        <h1 className="login-heading">{t.login.heading}</h1>
        <p className="login-subtitle">{t.login.subtitle}</p>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="sm-email">{t.login.emailLabel}</label>
          <input
            id="sm-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t.login.emailPlaceholder}
            required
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
              placeholder={t.login.passwordPlaceholder}
              required
              minLength={6}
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

        <label className="checkbox-row" htmlFor="sm-remember">
          <input
            id="sm-remember"
            name="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <span>{t.login.rememberMe}</span>
        </label>

        <button type="submit" className="btn btn-primary login-submit" disabled={submitting}>
          {submitting ? '…' : t.login.submit}
        </button>

        <p className="login-hint">
          {t.login.demoNote} <span className="mono">{DEMO_MANAGER_EMAIL}</span> / <span className="mono">safar-manager-2026</span>
        </p>
      </form>
    </div>
  );
}
