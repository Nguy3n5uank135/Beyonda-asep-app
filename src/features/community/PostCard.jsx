import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { getClub, getSchool } from './communityData';
import { pastLabel } from './relativeDays';

export default function PostCard({ post, community, showClub = false }) {
  const { t, localize } = useLanguage();
  const { reported, toggleLike, reportPost, deletePost, isStaff, setPinned } = community;

  if (reported.includes(post.id)) {
    return <div className="cm-card cm-muted">{t('community.reported')}</div>;
  }

  const club = getClub(post.clubId);
  const school = getSchool(post.schoolId);
  const canPin = isStaff && post.schoolId === community.schoolId;

  const handleDelete = () => {
    if (window.confirm(t('community.deleteConfirm'))) deletePost(post.id);
  };

  return (
    <article className={post.pinned ? 'cm-post is-pinned' : 'cm-post'}>
      <div className="cm-vote">
        <button
          type="button"
          className={post.likedByMe ? 'cm-like active' : 'cm-like'}
          aria-pressed={post.likedByMe}
          aria-label={t('community.like')}
          onClick={() => toggleLike(post.id)}
        >
          ▲
        </button>
        <span>{post.likeCount}</span>
      </div>

      <div className="cm-post-body">
        <div className="cm-meta">
          {post.pinned && <span className="cm-tag cm-tag-accent">📌 {t('community.pinned')}</span>}
          {showClub && club && (
            <Link to={`/community/${club.id}`} className="cm-meta-club">
              {club.emoji} {localize(club.name)}
            </Link>
          )}
          <span>
            {post.author}
            {post.isMine && ` (${t('community.you')})`}
          </span>
          {post.isOfficial && <span className="cm-tag cm-tag-accent">✔ {t('community.official')}</span>}
          {school && <span className="cm-tag">{localize(school.name)}</span>}
          <span>· {pastLabel(post.days, t)}</span>
        </div>

        <p className="cm-post-text">{localize(post.text)}</p>

        <div className="cm-actions">
          {canPin && (
            <button
              type="button"
              className="cm-link-btn"
              onClick={() => setPinned(post.id, !post.pinned)}
            >
              📌 {post.pinned ? t('community.unpin') : t('community.pin')}
            </button>
          )}
          {post.isMine ? (
            <button type="button" className="cm-link-btn" onClick={handleDelete}>
              🗑 {t('community.delete')}
            </button>
          ) : (
            <button type="button" className="cm-link-btn" onClick={() => reportPost(post.id)}>
              🚩 {t('community.report')}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
