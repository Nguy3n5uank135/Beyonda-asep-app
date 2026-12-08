import { useLanguage } from '../../i18n/useLanguage';
import LanguageSwitcher from '../../components/LanguageSwitcher';

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1 className="page-title">{t('sections.settings.title')}</h1>
      <p className="page-description">{t('sections.settings.description')}</p>

      <section className="card">
        <h2 className="card__title">{t('settings.language')}</h2>
        <LanguageSwitcher />
      </section>
    </>
  );
}