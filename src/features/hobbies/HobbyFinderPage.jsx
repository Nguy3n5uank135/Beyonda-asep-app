import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { ALL_HOBBIES, HOBBY_CATEGORIES, getRandomHobby } from './uncommonHobbies';
import { hobbyLabel } from './hobbyNames';
import { communityUrlForCategory } from '../community/communityData';

// Link to the Explore page with the search box pre-filled (English name).
const exploreUrl = (name) => `/hobbies/explore?q=${encodeURIComponent(name)}`;

export default function HobbyFinderPage() {
  const { t } = useLanguage();
  const [mode, setMode] = useState('surprise'); // 'surprise' | 'browse'

  return (
    <>
      <Link to="/hobbies" className="back-link">{t('finder.back')}</Link>
      <h1 className="page-title">{t('finder.title')}</h1>
      <p className="page-description">{t('finder.description')}</p>

      <div className="segmented" role="group" aria-label={t('finder.title')}>
        {['surprise', 'browse'].map((value) => (
          <button
            key={value}
            type="button"
            className={mode === value ? 'segmented__btn is-active' : 'segmented__btn'}
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
          >
            {t(`finder.${value}`)}
          </button>
        ))}
      </div>

      {mode === 'surprise' ? <SurpriseMode /> : <BrowseMode />}
    </>
  );
}

function SurpriseMode() {
  const { t, lang } = useLanguage();

  const [result, setResult] = useState(null);   // the hobby we landed on
  const [flicker, setFlicker] = useState('');   // English names shown during the animation
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    if (!spinning) return;
    const tick = setInterval(() => setFlicker(getRandomHobby().name), 70);
    const stop = setTimeout(() => setSpinning(false), 900);
    return () => {
      clearInterval(tick);
      clearTimeout(stop);
    };
  }, [spinning]);

  function handleSpin() {
    setResult(getRandomHobby(result?.name));
    setSpinning(true);
  }

  const shownName = spinning ? flicker : result?.name;
  const shown = shownName ? hobbyLabel(shownName, lang) : null;

  return (
    <div className="card spinner">
      <div className="spinner__label">{t('finder.randomLabel')}</div>

      <div
        className={spinning ? 'spinner__display is-spinning' : 'spinner__display'}
        aria-live={spinning ? 'off' : 'polite'}
      >
        {shown ?? <span className="spinner__placeholder">{t('finder.pressSpin')}</span>}
      </div>

      <button
        type="button"
        className="btn btn--primary"
        onClick={handleSpin}
        disabled={spinning}
      >
        🎲 {result ? t('finder.spinAgain') : t('finder.spin')}
      </button>

      {result && !spinning && (
        <div className="spinner__next">
          <span className="chip">{t(`finder.categories.${result.category}`)}</span>

          {result.needsSupervision && (
            <p className="notice">⚠️ {t('finder.supervision')}</p>
          )}

          <p className="spinner__likeit">{t('finder.likeIt')}</p>
          <div className="spinner__actions">
            <Link to={exploreUrl(result.name)} className="btn btn--primary">
              {t('finder.learnMore')} →
            </Link>
            <Link to={communityUrlForCategory(result.category)} className="btn btn--ghost">
              {t('finder.findPeople')}
            </Link>
          </div>
        </div>
      )}

      <p className="spinner__footnote">
        {t('finder.footnote', { count: ALL_HOBBIES.length })}
      </p>
    </div>
  );
}

function BrowseMode() {
  const { t, lang } = useLanguage();
  const [text, setText] = useState('');
  const [category, setCategory] = useState('all');

  const needle = text.trim().toLowerCase();
  const filtered = ALL_HOBBIES.filter(
    (hobby) =>
      (category === 'all' || hobby.category === category) &&
      (hobby.name.toLowerCase().includes(needle) ||
        hobbyLabel(hobby.name, lang).toLowerCase().includes(needle))
  );

  return (
    <div>
      <input
        className="search-form__input browse__search"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={t('finder.searchPlaceholder')}
        aria-label={t('finder.searchPlaceholder')}
      />

      <div className="browse__filters">
        {['all', ...HOBBY_CATEGORIES].map((value) => (
          <button
            key={value}
            type="button"
            className={category === value ? 'filter-chip is-active' : 'filter-chip'}
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
          >
            {value === 'all' ? t('finder.all') : t(`finder.categories.${value}`)}
          </button>
        ))}
      </div>

      <p className="browse__count">
        {t('finder.showing', { shown: filtered.length, total: ALL_HOBBIES.length })}
      </p>

      {filtered.length === 0 ? (
        <div className="status-box">{t('finder.none')}</div>
      ) : (
        <div className="hobby-pills">
          {filtered.map((hobby) => (
            <Link key={hobby.name} to={exploreUrl(hobby.name)} className="hobby-pill">
              {hobbyLabel(hobby.name, lang)}
              {hobby.needsSupervision && (
                <span title={t('finder.supervision')} aria-label={t('finder.supervision')}>
                  {' '}⚠️
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}