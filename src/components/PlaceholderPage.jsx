import { useLanguage } from '../i18n/useLanguage';

// Temporary page body. We'll replace it feature by feature.
// `section` matches a key in sections.* of the dictionaries.
export default function PlaceholderPage({ section }) {
  const { t } = useLanguage();

  return (
    <>
      <h1 className="page-title">{t(`sections.${section}.title`)}</h1>
      <p className="page-description">{t(`sections.${section}.description`)}</p>
      <div className="placeholder-card">{t('placeholder.comingSoon')}</div>
    </>
  );
}