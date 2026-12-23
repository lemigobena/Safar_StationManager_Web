import { useLanguage } from '../i18n/useLanguage';

interface NavbarProps {
  station: string;
  managerName: string;
  onLogout: () => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Navbar({ station, managerName, onLogout }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="topbar">
      <div className="topbar-scope">
        <span>{station}</span>
        <span className="role-pill">{t.roleLabel}</span>
      </div>
      <div className="topbar-actions">
        <select
          id="lang-select"
          name="language"
          aria-label={t.languageLabel}
          className="lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value as typeof lang)}
        >
          <option value="EN">EN</option>
          <option value="AM">አማርኛ (AM)</option>
          <option value="AO">Afaan Oromo (AO)</option>
        </select>
        <div className="user-chip">
          <span className="user-avatar" aria-hidden="true">{getInitials(managerName)}</span>
          <span className="user-name">{managerName}</span>
        </div>
        <button type="button" className="btn-ghost-light" onClick={onLogout}>
          {t.signOut}
        </button>
      </div>
    </header>
  );
}
