import { useLanguage } from '../../i18n/useLanguage';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import MascotSetup from '../mascot/MascotSetup';
import { UI } from '../mascot/mascotData';
import { useSay } from '../mascot/useSay';
import '../mascot/mascot.css';

export default function SettingsPage() {
  const { t } = useLanguage();
  const say = useSay();

  return (
    <>
      <h1 className="page-title">{t('sections.settings.title')}</h1>
      <p className="page-description">{t('sections.settings.description')}</p>

      <section className="card">
        <h2 className="card__title">{t('settings.language')}</h2>
        <LanguageSwitcher />
      </section>

      <section className="card">
        <h2 className="card__title">{say(UI.title)}</h2>
        <MascotSetup />
      </section>
    </>
  );
}