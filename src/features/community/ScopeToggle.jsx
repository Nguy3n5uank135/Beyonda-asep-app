import { useLanguage } from '../../i18n/useLanguage';

export default function ScopeToggle({ scope, onChange, hasSchool }) {
  const { t } = useLanguage();
  return (
    <div className="cm-pills" role="group">
      <button
        type="button"
        className={scope === 'mine' ? 'cm-pill active' : 'cm-pill'}
        aria-pressed={scope === 'mine'}
        disabled={!hasSchool}
        onClick={() => onChange('mine')}
      >
        {t('community.scopeMine')}
      </button>
      <button
        type="button"
        className={scope === 'all' ? 'cm-pill active' : 'cm-pill'}
        aria-pressed={scope === 'all'}
        onClick={() => onChange('all')}
      >
        {t('community.scopeAll')}
      </button>
    </div>
  );
}