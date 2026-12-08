import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';

// Floating button visible on every page.
// Later it will open a small chat panel instead of navigating.
export default function BuddyWidget() {
  const { t } = useLanguage();

  return (
    <Link to="/buddy" className="buddy-widget" aria-label={t('buddy.widgetLabel')}>
      🐾
    </Link>
  );
}