import { useLanguage } from '../i18n/useLanguage';

// Language names are shown in their own language on purpose,
// so a user can always find theirs.
const OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'zh-TW', label: '繁體中文' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="lang-switcher" role="group" aria-label="Language">
      {OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          className={option.code === language ? 'lang-switcher__btn is-active' : 'lang-switcher__btn'}
          aria-pressed={option.code === language}
          onClick={() => setLanguage(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}