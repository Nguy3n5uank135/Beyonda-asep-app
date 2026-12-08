import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { formatDuration } from '../utils/formatDuration';

// Receives one ContentItem through props and displays it.
export default function ContentCard({ item }) {
  const { t, localize } = useLanguage();

  // Each card remembers on its own whether its video player is open.
  const [isPlaying, setIsPlaying] = useState(false);

  const { emoji, hue } = item.visual;
  const thumbStyle = {
    background: `linear-gradient(135deg, hsl(${hue} 80% 72%), hsl(${hue + 40} 70% 56%))`,
  };

  // Articles show reading time, videos show length, everything else shows nothing.
  let length = null;
  if (item.contentType === 'video') {
    length = formatDuration(item.durationSec);
  } else if (item.contentType === 'article') {
    length = `${Math.round(item.durationSec / 60)} ${t('card.minRead')}`;
  }

  return (
    <article className="content-card">
      {isPlaying ? (
        <div className="content-card__player">
          <iframe
            src={item.embedUrl}
            title={localize(item.title)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className="content-card__thumb"
          style={item.thumbnailUrl ? undefined : thumbStyle}
        >
          {item.thumbnailUrl ? (
            <img
              className="content-card__img"
              src={item.thumbnailUrl}
              alt=""
              loading="lazy"
            />
          ) : (
            <span className="content-card__emoji" aria-hidden="true">{emoji}</span>
          )}

          {item.isShortForm && (
            <span className="content-card__badge">{t('card.short')}</span>
          )}

          {item.embedUrl && (
            <button
              type="button"
              className="content-card__play"
              aria-label={t('card.play')}
              onClick={() => setIsPlaying(true)}
            >
              ▶
            </button>
          )}
        </div>
      )}

      <div className="content-card__body">
        <h3 className="content-card__title">{localize(item.title)}</h3>
        <div className="content-card__creator">{item.creator}</div>

        <div className="content-card__meta">
          <span>{t(`contentType.${item.contentType}`)}</span>
          {length && <span>· {length}</span>}
        </div>

        {/* NEW: short description, used by Wikipedia (and later paper) results */}
        {item.summary && (
          <p className="content-card__summary">{item.summary}</p>
        )}

        <div className="content-card__topics">
          {item.topics.map((topic) => (
            <span key={topic} className="chip">{t(`topics.${topic}`)}</span>
          ))}
        </div>

        {/* NEW: the link label now depends on the source */}
        {item.url && (
          <a
            className="content-card__link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(`card.open.${item.source}`)} ↗
          </a>
        )}

        {/* NEW: attribution (Wikipedia's licence requires it) */}
        {item.license && (
          <div className="content-card__license">{item.license}</div>
        )}
      </div>
    </article>
  );
}