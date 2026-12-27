import { useLanguage } from '../i18n/useLanguage';
import type { Language } from '../types';

const LANG_OPTIONS: Language[] = ['EN', 'AM', 'AO'];

interface NavbarProps {
  station: string;
}

export function Navbar({ station }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="topbar">
      <div className="topbar-station">{station}</div>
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
    </header>
  );
}
