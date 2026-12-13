import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import './LanguageSwitcher.css';

const LANGS = [
  { code: 'en', native: 'English', short: 'EN' },
  { code: 'zh-TW', native: '繁體中文', short: '繁' },
  { code: 'vi', native: 'Tiếng Việt', short: 'VI' },
  { code: 'id', native: 'Bahasa Indonesia', short: 'ID' },
  { code: 'ko', native: '한국어', short: 'KO' },
];

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [alignLeft, setAlignLeft] = useState(false);
  const ref = useRef(null);

  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = () => {
    if (!open && ref.current) {
      const r = ref.current.getBoundingClientRect();
      setUp(window.innerHeight - r.bottom < 290);
      setAlignLeft(r.left < 230);
    }
    setOpen((o) => !o);
  };

  const choose = (code) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div
      ref={ref}
      className={`ls${up ? ' ls--up' : ''}${alignLeft ? ' ls--left' : ''}${open ? ' ls--open' : ''}`}
    >
      <button
        type="button"
        className="ls-btn"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language')}
      >
        <svg className="ls-globe" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.6 2.6 4 5.8 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.8-4-9s1.4-6.4 4-9z" />
        </svg>
        <span className="ls-name">{current.native}</span>
        <svg className="ls-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul className="ls-menu" role="listbox" aria-label={t('common.language')}>
          {LANGS.map((l) => (
            <li key={l.code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                className={`ls-item${l.code === lang ? ' is-active' : ''}`}
                onClick={() => choose(l.code)}
              >
                <span className="ls-badge">{l.short}</span>
                <span className="ls-item-name">{l.native}</span>
                {l.code === lang && (
                  <svg className="ls-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}