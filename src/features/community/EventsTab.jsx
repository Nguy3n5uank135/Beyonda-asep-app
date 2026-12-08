import { useLanguage } from '../../i18n/useLanguage';
import { SEED_EVENTS, getSchool } from './communityData';
import { futureLabel } from './relativeDays';

export default function EventsTab({ club, scope, community }) {
  const { t, localize } = useLanguage();

  const events = SEED_EVENTS
    .filter((e) => e.clubId === club.id)
    .filter((e) => scope === 'all' || e.schoolIds.includes(community.schoolId))
    .sort((a, b) => a.inDays - b.inDays);

  if (events.length === 0) return <p className="cm-muted">{t('community.noEvents')}</p>;

  return (
    <div>
      {events.map((event) => (
        <article key={event.id} className="cm-box">
          <div className="cm-row">
            <strong>{localize(event.title)}</strong>
            <span className="cm-muted">{futureLabel(event.inDays, t)}</span>
          </div>
          <p>📍 {localize(event.place)}</p>
          <div>
            {event.schoolIds.length > 1 && (
              <span className="cm-tag cm-tag-accent">{t('community.interSchool')}</span>
            )}
            {event.schoolIds.map((id) => {
              const school = getSchool(id);
              return school ? <span key={id} className="cm-tag">{localize(school.name)}</span> : null;
            })}
          </div>
        </article>
      ))}
    </div>
  );
}