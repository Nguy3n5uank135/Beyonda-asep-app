import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useAuth } from './useAuth';

export const MAX_POST_LENGTH = 280;

// `profiles!posts_author_id_fkey` names the exact link to follow (the post's author).
// Without it, Supabase sees several routes to profiles (author, likers, reporters) and refuses.
const POSTS_SELECT =
  'id, club_id, school_id, author_id, text, created_at, pinned, profiles!posts_author_id_fkey(nickname), likes(user_id)';

const MEMBERSHIPS_SELECT =
  'club_id, user_id, profiles!memberships_user_id_fkey(nickname, school_id)';

export function useCommunityData() {
  const { userId, profile } = useAuth();
  const [raw, setRaw] = useState({ posts: [], memberships: [], reportedIds: [], staffIds: [] });
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [actionError, setActionError] = useState(false);

  const reload = useCallback(async () => {
    const [postsRes, memRes, repRes, staffRes] = await Promise.all([
      supabase.from('posts').select(POSTS_SELECT).order('created_at', { ascending: false }).limit(200),
      supabase.from('memberships').select(MEMBERSHIPS_SELECT),
      supabase.from('reports').select('post_id'), // the rules only return YOUR reports
      supabase.rpc('staff_ids'),
    ]);
    const failed = postsRes.error || memRes.error || repRes.error;
    if (failed) {
      console.error(failed);
      setStatus('error');
      return;
    }
    // staff list is optional: if it fails, just show no "Official" badges
    const staffIds = staffRes.error
      ? []
      : (staffRes.data ?? []).map((x) => (typeof x === 'string' ? x : Object.values(x)[0]));
    setRaw({
      posts: postsRes.data,
      memberships: memRes.data,
      reportedIds: repRes.data.map((r) => r.post_id),
      staffIds,
    });
    setStatus('ready');
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const retry = () => {
    setStatus('loading');
    reload();
  };

  // Run a database request, remember if it failed, then refresh the screen data.
  const run = async (request) => {
    const { error } = await request;
    if (error) console.error(error);
    setActionError(Boolean(error));
    await reload();
  };

  // The server decides what staff can really do. This only controls what buttons we show.
  const isStaff = raw.staffIds.includes(userId);

  // Convert database rows (snake_case) into the shapes the components use.
  const posts = raw.posts.map((row) => {
    const likers = row.likes.map((l) => l.user_id);
    return {
      id: row.id,
      clubId: row.club_id,
      schoolId: row.school_id,
      authorId: row.author_id,
      author: row.profiles?.nickname ?? '?',
      text: row.text,
      createdAt: row.created_at,
      pinned: Boolean(row.pinned),
      isOfficial: raw.staffIds.includes(row.author_id),
      likeCount: likers.length,
      likedByMe: likers.includes(userId),
      isMine: row.author_id === userId,
    };
  });

  const memberships = raw.memberships.map((row) => ({
    clubId: row.club_id,
    userId: row.user_id,
    nickname: row.profiles?.nickname ?? '?',
    schoolId: row.profiles?.school_id ?? '',
  }));

  const joined = memberships.filter((m) => m.userId === userId).map((m) => m.clubId);

  const toggleJoin = (clubId) =>
    run(
      joined.includes(clubId)
        ? supabase.from('memberships').delete().eq('user_id', userId).eq('club_id', clubId)
        : supabase.from('memberships').insert({ user_id: userId, club_id: clubId })
    );

  const addPost = async (clubId, text, pinned = false) => {
    const clean = text.trim().slice(0, MAX_POST_LENGTH);
    if (!clean || !profile) return;
    await run(
      supabase.from('posts').insert({
        club_id: clubId,
        school_id: profile.school_id,
        author_id: userId,
        text: clean,
        pinned: Boolean(pinned) && isStaff, // the database also enforces this
      })
    );
  };

  const setPinned = (postId, pinned) =>
    run(supabase.rpc('set_post_pinned', { p_post: postId, p_pinned: pinned }));

  const deletePost = (postId) => run(supabase.from('posts').delete().eq('id', postId));

  const reportPost = (postId) =>
    run(supabase.from('reports').insert({ post_id: postId, reporter_id: userId }));

  const toggleLike = (postId) => {
    const post = posts.find((p) => p.id === postId);
    return run(
      post?.likedByMe
        ? supabase.from('likes').delete().eq('post_id', postId).eq('user_id', userId)
        : supabase.from('likes').insert({ post_id: postId, user_id: userId })
    );
  };

  return {
    status, actionError, retry,
    userId,
    isStaff,
    schoolId: profile?.school_id ?? '',
    nickname: profile?.nickname ?? '',
    posts, memberships, joined,
    reported: raw.reportedIds,
    toggleJoin, addPost, setPinned, deletePost, reportPost, toggleLike,
  };
}