import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { GROUPS, CLUBS, getGroup, getClub } from './communityData';
import { useCommunityData, MAX_POST_LENGTH } from './useCommunityData';
import { getPosts, getMembers } from './communityPosts';
import ProfileBar from './ProfileBar';
import PostCard from './PostCard';
import ScopeToggle from './ScopeToggle';

export default function CommunityPage() {
  const { t, localize } = useLanguage();
  const community = useCommunityData();
  const [params, setParams] = useSearchParams();
  const [scope, setScope] = useState('mine');
  const [announcement, setAnnouncement] = useState('');

  if (community.status === 'loading') return <p className="cm-muted">{t('community.loading')}</p>;
  if (community.status === 'error') {
    return (
      <div className="cm-page">
        <p className="notice">{t('community.loadError')}</p>
        <button className="btn" onClick={community.retry}>{t('community.retry')}</button>
      </div>
    );
  }

  const groupId = getGroup(params.get('group')) ? params.get('group') : '';
  const setGroup = (id) => setParams(id ? { group: id } : {});

  // Filter posts and clubs by group and school scope
  const posts = getPosts(community, { groupId: groupId || null, scope });
  const visibleClubs = CLUBS
    .filter((c) => !groupId || getClub(c.id).groupId === groupId)
    .filter((c) => scope === 'all' || !community.schoolId || c.schoolIds.includes(community.schoolId));

  const handlePostAnnouncement = async (e) => {
    e.preventDefault();
    const text = announcement.trim();
    if (!text) return;
    setAnnouncement('');
    // club_id = null makes it a school-wide announcement (pinned by default for staff)
    await community.addPost(null, text, true);
  };

  return (
    <div className="cm-page">
      <h1 className="page-title">{t('community.title')}</h1>
      <p className="page-description">{t('community.intro')}</p>

      <ProfileBar />
      <p className="cm-muted">{t('community.demoNote')}</p>
      {community.actionError && <p className="notice">{t('community.actionError')}</p>}

      {/* Staff Announcement Box */}
      {community.isStaff && (
        <form className="cm-card" onSubmit={handlePostAnnouncement} style={{ borderColor: 'var(--cm-accent)' }}>
          <h3 className="cm-section-title">📌 {t('community.postAnnouncement')}</h3>
          <textarea
            value={announcement}
            maxLength={MAX_POST_LENGTH}
            placeholder={t('community.announcementPlaceholder')}
            onChange={(e) => setAnnouncement(e.target.value)}
            rows={2}
          />
          <button className="btn" type="submit" disabled={!announcement.trim()}>
            {t('community.post')}
          </button>
        </form>
      )}

      {/* Group Pills */}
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
            {visibleClubs.length === 0 ? (
              <p className="cm-muted">{t('community.noClubsForSchool')}</p>
            ) : (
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
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}