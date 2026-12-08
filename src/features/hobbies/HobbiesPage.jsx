import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { HOBBIES } from './hobbyData';
import { ALL_HOBBIES } from './uncommonHobbies';

export default function HobbiesPage() {
  const { t, localize } = useLanguage();

  return (
    <>
      <h1 className="page-title">{t('sections.hobbies.title')}</h1>
      <p className="page-description">{t('sections.hobbies.description')}</p>

      <Link to="/hobbies/finder" className="finder-banner">
        <span className="finder-banner__emoji" aria-hidden="true">🎲</span>
        <span className="finder-banner__body">
          <strong>{t('finder.cardTitle')}</strong>
          <span>{t('finder.cardText', { count: ALL_HOBBIES.length })}</span>
        </span>
        <span aria-hidden="true">→</span>
      </Link>

      <Link to="/hobbies/explore" className="finder-banner">
        <span className="finder-banner__emoji" aria-hidden="true">🔎</span>
        <span className="finder-banner__body">
          <strong>{t('hobbies.researchTitle')}</strong>
          <span>{t('hobbies.researchText')}</span>
        </span>
        <span aria-hidden="true">→</span>
      </Link>

      <h2 className="results-title">{t('hobbies.choose')}</h2>

      <div className="hobby-grid">
        {HOBBIES.map((hobby) => (
          <Link key={hobby.id} to={`/hobbies/${hobby.id}`} className="hobby-card">
            <div
              className="hobby-card__top"
              style={{
                background: `linear-gradient(135deg, hsl(${hobby.hue} 80% 72%), hsl(${hobby.hue + 40} 70% 56%))`,
              }}
            >
              <span aria-hidden="true">{hobby.emoji}</span>
            </div>
            <div className="hobby-card__body">
              <h3 className="hobby-card__name">{localize(hobby.name)}</h3>
              <p className="hobby-card__tagline">{localize(hobby.tagline)}</p>
              <div className="content-card__topics">
                {hobby.topics.map((topic) => (
                  <span key={topic} className="chip">{t(`topics.${topic}`)}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}