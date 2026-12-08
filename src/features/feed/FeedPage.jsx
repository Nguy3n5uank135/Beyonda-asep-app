import { useLanguage } from '../../i18n/useLanguage';
import { getAllContent } from '../../content';
import ContentCard from '../../content/ContentCard';

// Loaded once when the file is first imported.
const ALL_ITEMS = getAllContent();

export default function FeedPage() {
  const { t } = useLanguage();

  return (
    <>
      <h1 className="page-title">{t('sections.feed.title')}</h1>
      <p className="page-description">{t('sections.feed.description')}</p>

      <div className="content-list">
        {/* One card per item. `key` must be unique within the list. */}
        {ALL_ITEMS.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}