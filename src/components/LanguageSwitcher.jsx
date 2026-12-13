import { useLanguage } from '../i18n/useLanguage';

// Language names are shown in their own language on purpose,
// so a user can always find theirs.
const OPTIONS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh-TW', label: '繁體中文', short: '中' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'id', label: 'Bahasa Indonesia', short: 'ID' },
  { code: 'th', label: 'ไทย', short: 'TH' },
];

export default function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`lang-switcher${compact ? ' lang-switcher--compact' : ''}`} role="group" aria-label="Language">
      {OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          className={option.code === language ? 'lang-switcher__btn is-active' : 'lang-switcher__btn'}
          aria-pressed={option.code === language}
          onClick={() => setLanguage(option.code)}
          title={option.label}
        >
          {compact ? option.short : option.label}
        </button>
      ))}
    </div>
  );
}