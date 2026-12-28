import { useRef, useState, type FormEvent } from 'react';
import { DEMO_MANAGER_EMAIL } from '../api/client';
import { MovingRoadScene, useDayNightCycle } from '../components/MovingRoadScene';
import { useLanguage } from '../i18n/useLanguage';
import type { Language } from '../types';
import './LoginPage.css';

const LANG_OPTIONS: Language[] = ['EN', 'AM', 'AO'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(\+251|0)[79]\d{8}$/;

interface LoginPageProps {
  onLogin: (email: string, password: string, remember: boolean) => Promise<void>;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const { lang, setLang, t } = useLanguage();
  const time = useDayNightCycle();
  const [email, setEmail] = useState(DEMO_MANAGER_EMAIL);
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const compact = trimmed.replace(/\s+/g, '');
    const nextEmailError = !trimmed
      ? t.login.errorInvalidEmail
      : !(EMAIL_RE.test(trimmed) || PHONE_RE.test(compact))
        ? 'Enter a valid email or Ethiopian phone number.'
        : null;
    const nextPasswordError = !password
      ? 'Password is required.'
      : password.length < 6
        ? t.login.errorShortPassword
        : null;

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setError('');

    if (nextEmailError) {
      emailRef.current?.focus();
      return;
    }
    if (nextPasswordError) {
      passwordRef.current?.focus();
      return;
    }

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
    <div className="sf-login-shell" data-time={time}>
      <div className="sf-login-arc" aria-hidden="true" />

      <header className="sf-login-topbar">
        <div className="sf-login-brand-row">
          <img
            src="/safar-logo-horizontal-light.svg"
            alt="Safar"
            className="sf-login-logo-img sf-login-logo-light-pill"
          />
        </div>
        <div className="sf-hero-copy">
          <h2 className="sf-hero-headline">
            Every scheduled departure,
            <br />
            <span className="sf-hero-headline-accent">dispatched right on time.</span>
          </h2>
          <p className="sf-hero-sub">
            Manage drivers, inspect registered vehicles, oversee station operators, and
            handle daily schedules and audits with complete local visibility.
          </p>
        </div>
      </header>

      <div className="sf-login-lang">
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

      <MovingRoadScene />

      <div className="sf-login-grid">
        <main className="sf-login-card-wrap">
          <form className="sf-login-card" onSubmit={handleSubmit} noValidate>
            <div className="sf-login-card-logo">
              <img
                src="/safar-logo-horizontal-light.svg"
                alt="Safar"
                className="sf-login-card-logo-img sf-login-logo-light-pill"
              />
            </div>

            <h1 className="sf-login-card-title">{lang === 'EN' ? 'Welcome Back' : t.login.submit}</h1>
            <p className="sf-login-card-subtitle">
              {lang === 'EN' ? 'Sign in to Safar Station Manager' : 'Ministry of Logistics'}
            </p>

            <div className="sf-login-field">
              <label htmlFor="sm-email" className="sf-login-label-sr">
                {lang === 'EN' ? 'Email or phone' : t.login.emailLabel}
              </label>
              <div className="sf-login-input-wrap">
                <span className="sf-login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="3" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  ref={emailRef}
                  id="sm-email"
                  name="email"
                  className="sf-login-input"
                  type="email"
                  autoComplete="email"
                  placeholder={lang === 'EN' ? 'Email address or phone' : t.login.emailLabel}
                  aria-invalid={Boolean(emailError || error)}
                  aria-describedby={emailError ? 'sm-email-error' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                    if (error) setError('');
                  }}
                />
              </div>
              {emailError && (
                <p id="sm-email-error" className="sf-login-field-error" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div className="sf-login-field">
              <label htmlFor="sm-pass" className="sf-login-label-sr">
                {t.login.passwordLabel}
              </label>
              <div className="sf-login-input-wrap">
                <span className="sf-login-input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="3" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  ref={passwordRef}
                  id="sm-pass"
                  name="password"
                  className="sf-login-input has-toggle"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder={lang === 'EN' ? 'Password' : t.login.passwordLabel}
                  aria-invalid={Boolean(passwordError || error)}
                  aria-describedby={passwordError ? 'sm-pass-error' : undefined}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError(null);
                    if (error) setError('');
                  }}
                />
                <button
                  type="button"
                  className="sf-login-eye"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? t.login.hidePassword : t.login.showPassword}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    {showPassword && <path d="m4 4 16 16" />}
                  </svg>
                </button>
              </div>
              {passwordError && (
                <p id="sm-pass-error" className="sf-login-field-error" role="alert">
                  {passwordError}
                </p>
              )}
            </div>

            {error && (
              <div className="sf-login-alert" role="alert">
                <strong>{error}</strong>
              </div>
            )}

            <button
              type="submit"
              className="sf-login-submit"
              disabled={submitting}
              style={{ marginTop: 22 }}
            >
              {!submitting && (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              )}
              <span>{submitting ? 'Signing in…' : lang === 'EN' ? 'Sign In' : t.login.submit}</span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
