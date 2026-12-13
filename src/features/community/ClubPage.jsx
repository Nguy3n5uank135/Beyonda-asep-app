import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { getClub, getGroup, getSchool } from './communityData';
import { useCommunityData } from './useCommunityData';
import { getMembers } from './communityPosts';
import PostsTab from './PostsTab';
import EventsTab from './EventsTab';
import MembersTab from './MembersTab';
import ScopeToggle from './ScopeToggle';

const TABS = ['posts', 'events', 'members'];
const RULES = ['rule1', 'rule2', 'rule3', 'rule4'];

export default function ClubPage() {
  const { t, localize } = useLanguage();
  const { clubId } = useParams();
  const community = useCommunityData();
  const [tab, setTab] = useState('posts');
  const [scope, setScope] = useState('mine');

  const club = getClub(clubId);
  if (!club) {
    return (
      <div className="cm-page">
        <p>{t('community.notFound')}</p>
        <Link to="/community">{t('community.back')}</Link>
      </div>
    );
  }
  if (community.status === 'loading') return <p className="cm-muted">{t('community.loading')}</p>;
  if (community.status === 'error') {
    return (
      <div className="cm-page">
        <p className="notice">{t('community.loadError')}</p>
        <button className="btn" onClick={community.retry}>{t('community.retry')}</button>
      </div>
    );
  }

  const group = getGroup(club.groupId) || { hue: 210, emoji: '📌', name: { en: 'Club', 'zh-TW': '社團' } };
  const isJoined = community.joined.includes(club.id);
  const memberCount = getMembers(community, club.id).length;
  const isOfferedAtMySchool = !community.schoolId || club.schoolIds.includes(community.schoolId);

  const tabContent = {
    posts: <PostsTab club={club} scope={scope} community={community} />,
    events: <EventsTab club={club} scope={scope} community={community} />,
    members: <MembersTab club={club} scope={scope} community={community} />,
  };

  return (
    <div className="cm-page" style={{ '--hue': group.hue }}>
      <Link to="/community" className="back-link">{t('community.back')}</Link>

      <div className="cm-banner" />
      <div className="cm-club-head">
        <div className="cm-avatar">{club.emoji}</div>
        <div className="cm-club-titles">
          <h1 className="page-title">{localize(club.name)}</h1>
          <span className="cm-muted">{group.emoji} {localize(group.name)}</span>
        </div>
        <button className="btn" onClick={() => community.toggleJoin(club.id)}>
          {isJoined ? t('community.leave') : t('community.join')}
        </button>
      </div>

      {!isOfferedAtMySchool && (
        <p className="notice">
          ℹ️ {t('community.otherSchoolClubNote')}
        </p>
      )}

      {community.actionError && <p className="notice">{t('community.actionError')}</p>}

      <div className="cm-tabs">
        {TABS.map((id) => (
          <button
            key={id}
            className={tab === id ? 'cm-tab active' : 'cm-tab'}
            onClick={() => setTab(id)}
          >
            {t(`community.tab_${id}`)}
          </button>
        ))}
      </div>

      <div className="cm-layout">
        <main className="cm-main">
          <ScopeToggle scope={scope} onChange={setScope} hasSchool={Boolean(community.schoolId)} />
          {tabContent[tab]}
        </main>

        <aside className="cm-side">
          <section className="cm-card">
            <h2 className="cm-section-title">{t('community.about')}</h2>
            <p>{localize(club.description)}</p>
            <p className="cm-muted">👥 {t('community.members', { n: memberCount })}</p>
          </section>

          {club.schoolIds?.length > 0 && (
            <section className="cm-card">
              <h2 className="cm-section-title">{t('community.schoolsOffering')}</h2>
              <div className="cm-pills" style={{ margin: 0 }}>
                {club.schoolIds.map((sid) => {
                  const s = getSchool(sid);
                  return s ? (
                    <span key={sid} className={sid === community.schoolId ? 'cm-tag cm-tag-accent' : 'cm-tag'}>
                      {localize(s.name)}
                    </span>
                  ) : null;
                })}
              </div>
            </section>
          )}

          <section className="cm-card">
            <h2 className="cm-section-title">{t('community.rulesTitle')}</h2>
            <ol className="cm-rules">
              {RULES.map((r) => <li key={r}>{t(`community.${r}`)}</li>)}
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}
