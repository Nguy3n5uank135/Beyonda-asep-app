import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { ALL_HOBBIES, HOBBY_CATEGORIES, getRandomHobby, matchesCost } from './uncommonHobbies';
import { getHobbyDescription } from './hobbyDescriptions';
import { communityUrlForCategory } from '../community/communityData';


// Link to the Explore page with the search box pre-filled.
const exploreUrl = (name) => `/hobbies/explore?q=${encodeURIComponent(name)}`;


export default function HobbyFinderPage() {
  const { t } = useLanguage();
  const [mode, setMode] = useState('surprise'); // 'surprise' | 'browse'
  const [cost, setCost] = useState('all');      // 'all' | 'free' | 'paid'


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


      <CostFilter value={cost} onChange={setCost} />


      {/* key={cost} resets the spinner when the cost filter changes */}
      {mode === 'surprise' ? <SurpriseMode key={cost} cost={cost} /> : <BrowseMode cost={cost} />}
    </>
  );
}


function CostFilter({ value, onChange }) {
  const { t } = useLanguage();
  const options = [
    ['all', t('finder.all')],
    ['free', `🆓 ${t('finder.free')}`],
    ['paid', `💰 ${t('finder.paid')}`],
  ];


  return (
    <div className="browse__filters" role="group" aria-label={t('finder.costLabel')}>
      {options.map(([key, label]) => (
        <button
          key={key}
          type="button"
          className={value === key ? 'filter-chip is-active' : 'filter-chip'}
          aria-pressed={value === key}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}


function SurpriseMode({ cost }) {
  const { t, localize } = useLanguage();


  const [result, setResult] = useState(null);   // the hobby we landed on
  const [flicker, setFlicker] = useState('');   // names shown during the animation
  const [spinning, setSpinning] = useState(false);


  // While spinning: swap the shown name every 70ms, stop after 900ms.
  // The returned cleanup function clears both timers.
  useEffect(() => {
    if (!spinning) return;
    const tick = setInterval(() => setFlicker(getRandomHobby(undefined, cost).name), 70);
    const stop = setTimeout(() => setSpinning(false), 900);
    return () => {
      clearInterval(tick);
      clearTimeout(stop);
    };
  }, [spinning, cost]);


  function handleSpin() {
    setResult(getRandomHobby(result?.name, cost)); // decided now, revealed after the animation
    setSpinning(true);
  }


  const shown = spinning ? flicker : result?.name;
  const poolSize = ALL_HOBBIES.filter((hobby) => matchesCost(hobby, cost)).length;


  // Only show the description once the spin has finished.
  // Returns null if this hobby has no description yet.
  const description = result && !spinning ? getHobbyDescription(result.name) : null;


  return (
    <div className="card spinner">
      <div className="spinner__label">{t('finder.randomLabel')}</div>


      <div
        className={spinning ? 'spinner__display is-spinning' : 'spinner__display'}
        aria-live={spinning ? 'off' : 'polite'}
      >
        {shown ?? <span className="spinner__placeholder">{t('finder.pressSpin')}</span>}
      </div>


      {description && (
        <p className="spinner__description">{localize(description)}</p>
      )}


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
          <div className="spinner__chips">
            <span className="chip">{t(`finder.categories.${result.category}`)}</span>
            <span className={result.isFree ? 'chip chip--free' : 'chip chip--paid'}>
              {result.isFree ? '🆓' : '💰'} {t(result.isFree ? 'finder.free' : 'finder.paid')}
            </span>
          </div>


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
        {t('finder.footnote', { count: poolSize })}
      </p>
    </div>
  );
}


function BrowseMode({ cost }) {
  const { t } = useLanguage();
  const [text, setText] = useState('');
  const [category, setCategory] = useState('all');


  // Derived, not stored: recalculated on every render.
  const needle = text.trim().toLowerCase();
  const filtered = ALL_HOBBIES.filter(
    (hobby) =>
      (category === 'all' || hobby.category === category) &&
      matchesCost(hobby, cost) &&
      hobby.name.toLowerCase().includes(needle)
  );
  const totalForCost = ALL_HOBBIES.filter((hobby) => matchesCost(hobby, cost)).length;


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
        {t('finder.showing', { shown: filtered.length, total: totalForCost })}
      </p>


      {filtered.length === 0 ? (
        <div className="status-box">{t('finder.none')}</div>
      ) : (
        <div className="hobby-pills">
          {filtered.map((hobby) => (
            <Link key={hobby.name} to={exploreUrl(hobby.name)} className="hobby-pill">
              {hobby.name}
              <span
                title={t(hobby.isFree ? 'finder.free' : 'finder.paid')}
                aria-label={t(hobby.isFree ? 'finder.free' : 'finder.paid')}
              >
                {' '}{hobby.isFree ? '🆓' : '💰'}
              </span>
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