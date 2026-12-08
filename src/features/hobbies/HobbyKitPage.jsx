import { Link, Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import ContentCard from '../../content/ContentCard';
import { adaptCuratedYoutube } from '../../content/adapters/youtubeCuratedAdapter';
import { useExploreSearch } from '../explore/useExploreSearch';
import { getClubByHobby } from '../community/communityData';
import { getHobbyById } from './hobbyData';

// Outer component: only checks the URL. It calls no data hooks, so the
// early return is safe (hooks must never come after a conditional return).
export default function HobbyKitPage() {
  const { hobbyId } = useParams(); // from the route "/hobbies/:hobbyId"
  const hobby = getHobbyById(hobbyId);

  if (!hobby) return <Navigate to="/hobbies" replace />;
  return <HobbyKit hobby={hobby} />;
}

// A small layout helper used by all four sections.
function KitSection({ number, title, hint, children }) {
  return (
    <section className="kit-section">
      <div className="kit-section__head">
        <span className="kit-section__number">{number}</span>
        <div>
          <h2 className="kit-section__title">{title}</h2>
          <p className="kit-section__hint">{hint}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

// Inner component: always has a valid hobby, so hooks are fine here.
function HobbyKit({ hobby }) {
  const { t, localize } = useLanguage();

  // Learn: reuse the Explore search hook and show the top Wikipedia result.
  const wiki = useExploreSearch(localize(hobby.searchTerms));
  const wikiItem = wiki.items[0];

  // Watch: curated videos go through the same adapter as before.
  const videos = hobby.videos.map(adaptCuratedYoutube);
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    localize(hobby.youtubeSearch)
  )}`;

  // Connect: the club that belongs to this hobby (may be undefined).
  const club = getClubByHobby(hobby.id);

  const { hue } = hobby;
  const bannerStyle = {
    background: `linear-gradient(135deg, hsl(${hue} 80% 72%), hsl(${hue + 40} 70% 56%))`,
  };

  return (
    <>
      <Link to="/hobbies" className="back-link">{t('hobbies.back')}</Link>

      <div className="kit-banner" style={bannerStyle}>
        <span className="kit-banner__emoji" aria-hidden="true">{hobby.emoji}</span>
        <div>
          <div className="kit-banner__label">{t('hobbies.kitLabel')}</div>
          <h1 className="kit-banner__name">{localize(hobby.name)}</h1>
          <p className="kit-banner__tagline">{localize(hobby.tagline)}</p>
        </div>
      </div>

      {/* 1. LEARN */}
      <KitSection number="1" title={t('hobbies.learn')} hint={t('hobbies.learnHint')}>
        {wiki.status === 'loading' && <div className="status-box">{t('explore.loading')}</div>}
        {wiki.status === 'error' && (
          <div className="status-box status-box--error">{t('explore.error')}</div>
        )}
        {wiki.status === 'success' && !wikiItem && (
          <div className="status-box">{t('explore.noResults')}</div>
        )}
        {wikiItem && (
          <div className="kit-single">
            <ContentCard item={wikiItem} />
          </div>
        )}
      </KitSection>

      {/* 2. WATCH */}
      <KitSection number="2" title={t('hobbies.watch')} hint={t('hobbies.watchHint')}>
        {videos.length > 0 && (
          <div className="content-list">
            {videos.map((video) => (
              <ContentCard key={video.id} item={video} />
            ))}
          </div>
        )}
        <a
          className="external-links__btn"
          href={youtubeSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('hobbies.searchYouTube')} ↗
        </a>
      </KitSection>

      {/* 3. TRY */}
      <KitSection number="3" title={t('hobbies.try')} hint={t('hobbies.tryHint')}>
        <div className="card">
          <h3 className="card__title">
            {localize(hobby.tryIt.title)} · {hobby.tryIt.minutes} {t('hobbies.minutes')}
          </h3>
          <ol className="steps">
            {localize(hobby.tryIt.steps).map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </KitSection>

      {/* 4. CONNECT */}
      <KitSection number="4" title={t('hobbies.connect')} hint={t('hobbies.connectHint')}>
        {club ? (
          <Link to={`/community/${club.id}`} className="external-links__btn">
            {club.emoji} {t('hobbies.openClub', { club: localize(club.name) })} →
          </Link>
        ) : (
          <Link to="/community" className="external-links__btn">
            {t('hobbies.openCommunity')} →
          </Link>
        )}
      </KitSection>
    </>
  );
}