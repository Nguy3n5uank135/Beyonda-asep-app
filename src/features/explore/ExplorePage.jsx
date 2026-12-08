import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import ContentCard from '../../content/ContentCard';
import ExternalSearchLinks from './ExternalSearchLinks';
import { useExploreSearch } from './useExploreSearch';

export default function ExplorePage() {
  const { t } = useLanguage();

  // /hobbies/explore?q=origami opens the page with "origami" already searched.
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';

  const [inputValue, setInputValue] = useState(initialQuery); // what is typed right now
  const [query, setQuery] = useState(initialQuery);           // what was actually submitted

  const { status, items } = useExploreSearch(query);

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setQuery(inputValue.trim());
  }

  return (
    <>
      <Link to="/hobbies" className="back-link">{t('explore.back')}</Link>
      <h1 className="page-title">{t('sections.explore.title')}</h1>
      <p className="page-description">{t('sections.explore.description')}</p>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-form__input"
          type="search"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder={t('explore.placeholder')}
          aria-label={t('explore.placeholder')}
        />
        <button className="search-form__btn" type="submit">
          {t('explore.search')}
        </button>
      </form>

      {status === 'idle' && <div className="status-box">{t('explore.hint')}</div>}
      {status === 'loading' && <div className="status-box">{t('explore.loading')}</div>}
      {status === 'error' && (
        <div className="status-box status-box--error">{t('explore.error')}</div>
      )}
      {status === 'success' && items.length === 0 && (
        <div className="status-box">{t('explore.noResults')}</div>
      )}

      {status === 'success' && items.length > 0 && (
        <>
          <h2 className="results-title">
            {t('explore.resultsFor')} “{query}”
          </h2>

          <div className="content-list">
            {items.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>

          {/* The finite end state */}
          <div className="end-card">
            <p className="end-card__text">{t('explore.endOfResults')}</p>
            <ExternalSearchLinks query={query} />
          </div>
        </>
      )}

      {/* Link-outs are also useful when there were no results */}
      {status === 'success' && items.length === 0 && (
        <ExternalSearchLinks query={query} />
      )}
    </>
  );
}