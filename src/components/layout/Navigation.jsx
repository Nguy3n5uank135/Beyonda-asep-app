import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import LanguageSwitcher from '../LanguageSwitcher';

// To add a page to the menu, add one line here (plus a route in App.jsx).
const NAV_ITEMS = [
  { to: '/hobbies', key: 'hobbies', icon: '🎨' },
  { to: '/community', key: 'community', icon: '💬' },
  { to: '/buddy', key: 'buddy', icon: '🐾' },
  { to: '/checkin', key: 'checkin', icon: '✅' },
  { to: '/settings', key: 'settings', icon: '⚙️' },
];

export default function Navigation() {
  const { t } = useLanguage();

  return (
    <nav className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__name">{t('app.name')}</div>
        <div className="sidebar__tagline">{t('app.tagline')}</div>
      </div>

      <ul className="nav-list">
        {NAV_ITEMS.map((item) => (
          <li key={item.key}>
            {/* NavLink adds the "active" class to the current page's link.
                `end` stops "/" from counting as active on every page. */}
            <NavLink to={item.to} end={item.to === '/'} className="nav-link">
              <span className="nav-link__icon" aria-hidden="true">{item.icon}</span>
              <span>{t(`nav.${item.key}`)}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar__footer">
        <LanguageSwitcher compact />
      </div>
    </nav>
  );
}