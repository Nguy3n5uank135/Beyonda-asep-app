import { useLanguage } from '../../i18n/useLanguage';

// "Link out, don't scrape": for sources without a usable public API,
// we open the real site's own search in a new tab.
export default function ExternalSearchLinks({ query }) {
  const { t } = useLanguage();

  // encodeURIComponent makes text safe inside a URL ("a b" -> "a%20b")
  const q = encodeURIComponent(query);

  const links = [
    { key: 'google', url: `https://www.google.com/search?q=${q}` },
    { key: 'scholar', url: `https://scholar.google.com/scholar?q=${q}` },
    { key: 'youtube', url: `https://www.youtube.com/results?search_query=${q}` },
  ];

  return (
    <div className="external-links">
      <span className="external-links__label">{t('explore.keepExploring')}</span>
      {links.map((link) => (
        <a
          key={link.key}
          className="external-links__btn"
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(`explore.links.${link.key}`)} ↗
        </a>
      ))}
    </div>
  );
}