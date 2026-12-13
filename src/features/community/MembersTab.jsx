import { useLanguage } from '../../i18n/useLanguage';
import { SCHOOLS } from './communityData';
import { getMembers } from './communityPosts';

export default function MembersTab({ club, scope, community }) {
  const { t, localize } = useLanguage();
  const { schoolId, userId } = community;

  const members = getMembers(community, club.id);

  // Only show schools that actually offer this club (or all schools if the club has no school list).
  const clubSchools = club.schoolIds
    ? SCHOOLS.filter((s) => club.schoolIds.includes(s.id))
    : SCHOOLS;
  const visibleSchools = scope === 'mine'
    ? clubSchools.filter((s) => s.id === schoolId)
    : clubSchools;

  if (visibleSchools.length === 0) {
    return <p className="cm-muted">{t('community.noMembers')}</p>;
  }

  return (
    <div>
      {visibleSchools.map((school) => {
        const list = members.filter((m) => m.schoolId === school.id);
        return (
          <section key={school.id} className="cm-box">
            <h3>{localize(school.name)}</h3>
            {list.length === 0 ? (
              <p className="cm-muted">{t('community.noMembers')}</p>
            ) : (
              <div>
                {list.map((m) => (
                  <span
                    key={m.userId}
                    className={m.userId === userId ? 'cm-chip cm-chip-you' : 'cm-chip'}
                  >
                    {m.nickname}
                    {m.userId === userId && ` (${t('community.you')})`}
                  </span>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
