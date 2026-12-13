import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { SCHOOLS, GROUPS, CLUBS, getGroup, getClub, getClubSchoolId, getSchool, schoolColor } from './communityData';
import { useCommunityData, MAX_POST_LENGTH } from './useCommunityData';
import { getPosts, getMembers } from './communityPosts';
import ProfileBar from './ProfileBar';
import PostCard from './PostCard';
import ScopeToggle from './ScopeToggle';

function ClubRow({ club, community, t, localize }) {
  const count = getMembers(community, club.id).length;
  const schoolId = getClubSchoolId(club);
  const school = schoolId ? getSchool(schoolId) : null;
  const color = schoolColor(schoolId);
  const isMine = Boolean(community.schoolId && schoolId === community.schoolId);

  return (
    <Link
      to={`/community/${club.id}`}
      className={isMine ? 'cm-club-row is-mine' : 'cm-club-row'}
      style={{
        '--hue': getGroup(club.groupId)?.hue ?? 210,
        '--school-soft': color.soft,
        '--school-border': color.border,
        '--school-text': color.text,
      }}
    >
      <span className="cm-club-icon">{club.emoji}</span>
      <span className="cm-club-main">
        <span className="cm-club-name">{localize(club.name)}</span>
        {community.joined.includes(club.id) && ' ✓'}
        <span className="cm-muted cm-block">{t('community.members', { n: count })}</span>
        {school && (
          <span className="cm-school-badge" title={localize(school.name)}>
            {localize(school.name)}
          </span>
        )}
      </span>
    </Link>
  );
}

export default function CommunityPage() {
  const { t, localize } = useLanguage();
  const community = useCommunityData();
  const [params, setParams] = useSearchParams();
  const [scope, setScope] = useState('mine');
  const [announcement, setAnnouncement] = useState('');
  const [clubTab, setClubTab] = useState('mine');
  const [hiddenSchools, setHiddenSchools] = useState([]);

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
  const groupClubs = CLUBS.filter((c) => !groupId || getClub(c.id)?.groupId === groupId);
  const mySchoolClubs = community.schoolId
    ? groupClubs.filter((c) => getClubSchoolId(c) === community.schoolId)
    : [];
  const allClubsList = groupClubs.filter((c) => {
    const sid = getClubSchoolId(c);
    return !sid || !hiddenSchools.includes(sid);
  });
  const effectiveClubTab = community.schoolId ? clubTab : 'all';

  const toggleSchoolFilter = (id) => {
    setHiddenSchools((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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
            {community.schoolId ? (
              <div className="cm-tabs cm-tabs--clubs">
                <button
                  type="button"
                  className={effectiveClubTab === 'mine' ? 'cm-tab active' : 'cm-tab'}
                  onClick={() => setClubTab('mine')}
                >
                  {t('community.mySchoolClubs')}
                </button>
                <button
                  type="button"
                  className={effectiveClubTab === 'all' ? 'cm-tab active' : 'cm-tab'}
                  onClick={() => setClubTab('all')}
                >
                  {t('community.allClubsSection')}
                </button>
              </div>
            ) : (
              <h2 className="cm-section-title">{t('community.allClubsSection')}</h2>
            )}

            {effectiveClubTab === 'all' && (
              <details className="cm-school-filter">
                <summary>{t('community.filterBySchool')}</summary>
                <div className="cm-school-filter-list">
                  {SCHOOLS.map((s) => {
                    const color = schoolColor(s.id);
                    const hidden = hiddenSchools.includes(s.id);
                    return (
                      <label
                        key={s.id}
                        className={hidden ? 'cm-school-filter-item is-off' : 'cm-school-filter-item'}
                        style={{ '--school-soft': color.soft, '--school-border': color.border, '--school-text': color.text }}
                      >
                        <input
                          type="checkbox"
                          checked={!hidden}
                          onChange={() => toggleSchoolFilter(s.id)}
                        />
                        <span>{localize(s.name)}</span>
                      </label>
                    );
                  })}
                </div>
              </details>
            )}

            {effectiveClubTab === 'mine' ? (
              mySchoolClubs.length === 0 ? (
                <p className="cm-muted">{t('community.noClubsForSchool')}</p>
              ) : (
                <div className="cm-club-list">
                  {mySchoolClubs.map((club) => (
                    <ClubRow
                      key={club.id}
                      club={club}
                      community={community}
                      t={t}
                      localize={localize}
                    />
                  ))}
                </div>
              )
            ) : allClubsList.length === 0 ? (
              <p className="cm-muted">{t('community.noClubsForSchool')}</p>
            ) : (
              <div className="cm-club-list">
                {allClubsList.map((club) => (
                  <ClubRow
                    key={club.id}
                    club={club}
                    community={community}
                    t={t}
                    localize={localize}
                  />
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
