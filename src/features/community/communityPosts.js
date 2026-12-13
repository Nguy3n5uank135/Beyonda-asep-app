import { getClub } from './communityData';

const DAY_MS = 24 * 60 * 60 * 1000;

// Filters: clubId (one club), groupId (all clubs in a group), scope ('mine' | 'all').
export function getPosts(community, { clubId = null, groupId = null, scope }) {
  return community.posts
    .map((p) => ({
      ...p,
      days: Math.max(0, Math.floor((Date.now() - new Date(p.createdAt).getTime()) / DAY_MS)),
    }))
    .filter((p) => !clubId || p.clubId === clubId)
    .filter((p) => !groupId || !p.clubId || getClub(p.clubId)?.groupId === groupId)
    .filter((p) => scope === 'all' || p.schoolId === community.schoolId)
    .sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        new Date(b.createdAt) - new Date(a.createdAt)
    );
}

export const getMembers = (community, clubId) =>
  community.memberships.filter((m) => m.clubId === clubId);
