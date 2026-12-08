import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { MAX_POST_LENGTH } from './useCommunityData';
import { getPosts } from './communityPosts';
import PostCard from './PostCard';

export default function PostsTab({ club, scope, community }) {
  const { t } = useLanguage();
  const [draft, setDraft] = useState('');
  const isJoined = community.joined.includes(club.id);

  const posts = getPosts(community, { clubId: club.id, scope });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = draft;
    setDraft('');
    await community.addPost(club.id, text);
  };

  return (
    <div>
      {isJoined ? (
        <form className="cm-card" onSubmit={handleSubmit}>
          <textarea
            value={draft}
            maxLength={MAX_POST_LENGTH}
            placeholder={t('community.writePlaceholder')}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
          />
          <button className="btn" type="submit" disabled={!draft.trim()}>
            {t('community.post')}
          </button>
        </form>
      ) : (
        <p className="cm-muted">{t('community.joinToPost')}</p>
      )}

      <p className="cm-muted">{t('community.sortNote')}</p>

      {posts.length === 0 && <p className="cm-muted">{t('community.noPosts')}</p>}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} community={community} />
      ))}
    </div>
  );
}