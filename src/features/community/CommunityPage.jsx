import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { GROUPS, CLUBS, getGroup, getClub } from './communityData';
import { useCommunityData } from './useCommunityData';
import { getPosts, getMembers } from './communityPosts';
import ProfileBar from './ProfileBar';
import PostCard from './PostCard';
import ScopeToggle from './ScopeToggle';

export default function CommunityPage() {
  const { t, localize } = useLanguage();
  const community = useCommunityData();
  const [params, setParams] = useSearchParams();
  const [scope, setScope] = useState('mine');

  // All hooks are above; early returns below are safe.
  if (community.status === 'loading') return <p className="cm-muted">{t('community.loading')}</p>;
  if (community.status === 'error') {
    return (
      <div className="cm-page">
        <p className="notice">{t('community.loadError')}</p>
        <button className="btn" onClick={community.retry}>{t('community.retry')}</button>
      </div>
    );
  }

  // ?group=crafts in the URL picks a group (the hobby finder links here).
  const groupId = getGroup(params.get('group')) ? params.get('group') : '';
  const setGroup = (id) => setParams(id ? { group: id } : {});

  const posts = getPosts(community, { groupId: groupId || null, scope });
  const visibleClubs = CLUBS.filter((c) => !groupId || getClub(c.id).groupId === groupId);

  return (
    <div className="cm-page">
      <h1 className="page-title">{t('community.title')}</h1>
      <p className="page-description">{t('community.intro')}</p>

      <ProfileBar />
      <p className="cm-muted">{t('community.demoNote')}</p>
      {community.actionError && <p className="notice">{t('community.actionError')}</p>}

      <div className="cm-pills">
        <button
          type="button"
          className={groupId === '' ? 'cm-pill active' : 'cm-pill'}
          onClick={() => setGroup('')}
        >
          {t('community.allGroups')}
        </button>
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            className={groupId === g.id ? 'cm-pill active' : 'cm-pill'}
            onClick={() => setGroup(g.id)}
          >
            {g.emoji} {localize(g.name)}
          </button>
        ))}
      </div>

      <div className="cm-layout">
        <main className="cm-main">
          <h2 className="cm-section-title">{t('community.latest')}</h2>
          <ScopeToggle scope={scope} onChange={setScope} hasSchool={Boolean(community.schoolId)} />
          <p className="cm-muted">{t('community.sortNote')}</p>

          {posts.length === 0 && <p className="cm-muted">{t('community.noPosts')}</p>}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} community={community} showClub />
          ))}
        </main>

        <aside className="cm-side cm-side--clubs">
          <section className="cm-card">
            <h2 className="cm-section-title">{t('community.clubs')}</h2>
            <div className="cm-club-list">
              {visibleClubs.map((club) => {
                const count = getMembers(community, club.id).length;
                return (
                  <Link
                    key={club.id}
                    to={`/community/${club.id}`}
                    className="cm-club-row"
                    style={{ '--hue': getGroup(club.groupId).hue }}
                  >
                    <span className="cm-club-icon">{club.emoji}</span>
                    <span>
                      <span className="cm-club-name">{localize(club.name)}</span>
                      {community.joined.includes(club.id) && ' ✓'}
                      <span className="cm-muted cm-block">{t('community.members', { n: count })}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}