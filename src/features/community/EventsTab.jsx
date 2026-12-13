import { useLanguage } from '../../i18n/useLanguage';
import { SEED_EVENTS, getSchool } from './communityData';

export default function EventsTab({ club, scope, community }) {
  const { t, localize } = useLanguage();
  const { schoolId } = community;

  const events = SEED_EVENTS.filter((e) => e.clubId === club.id).filter(
    (e) => scope === 'all' || e.schoolIds.includes(schoolId)
  );

  if (events.length === 0) {
    return <p className="cm-muted">{t('community.noEvents')}</p>;
  }

  return (
    <div className="cm-events">
      {events.map((e) => (
        <article key={e.id} className="cm-box">
          <div className="cm-row">
            <h3>{localize(e.title)}</h3>
            <span className="cm-tag">{t('community.inDays', { n: e.inDays })}</span>
          </div>
          <p className="cm-muted">📍 {localize(e.place)}</p>
          <div className="cm-meta">
            {e.schoolIds.map((sid) => {
              const s = getSchool(sid);
              return s ? (
                <span key={sid} className="cm-tag">
                  {localize(s.name)}
                </span>
              ) : null;
            })}
          </div>
        </article>
      ))}
    </div>
  );
}