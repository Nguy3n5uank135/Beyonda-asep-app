import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';
import { useAuth } from '../community/useAuth';

const NO_FILTERS = { needTime: false, needLevel: false };

// Load my picks, then (if I have any) my matches. The matching itself runs in the database.
async function fetchAll(userId, filters) {
  const { data: mine, error: e1 } = await supabase
    .from('buddy_profiles')
    .select('interests, goals, level, times, style')
    .eq('user_id', userId)
    .maybeSingle();
  if (e1) {
    console.error(e1);
    return { userId, failed: true, mine: null, matches: [] };
  }
  if (!mine) return { userId, failed: false, mine: null, matches: [] };

  const { data: matches, error: e2 } = await supabase.rpc('match_buddies', {
    max_count: 10,
    need_time: filters.needTime,
    need_level: filters.needLevel,
  });
  if (e2) {
    console.error(e2);
    return { userId, failed: true, mine, matches: [] };
  }
  return { userId, failed: false, mine, matches: matches || [] };
}

export function useBuddy() {
  const { userId, profile, loading: authLoading } = useAuth();
  const [state, setState] = useState(null); // { userId, failed, mine, matches }
  const [filters, setFilters] = useState(NO_FILTERS);

  // Runs at sign-in and again whenever a filter is switched.
  useEffect(() => {
    if (!userId || !isSupabaseConfigured) return;
    let cancelled = false;
    fetchAll(userId, filters).then((r) => {
      if (!cancelled) setState(r);
    });
    return () => {
      cancelled = true;
    };
  }, [userId, filters]);

  // Only trust `state` if it belongs to the person who is signed in right now.
  const ready = userId && state?.userId === userId;
  const loading = Boolean(authLoading || (userId && isSupabaseConfigured && !ready));

  // extras = { level, times, style }
  const save = async (interests, goals, extras) => {
    const { error } = await supabase.rpc('save_buddy_profile', {
      p_interests: interests,
      p_goals: goals,
      p_level: extras.level,
      p_times: extras.times,
      p_style: extras.style,
    });
    if (error) {
      console.error('save buddy failed:', error);
      return false;
    }
    // A filter makes no sense if the matching pick was removed, so switch it off.
    const next = {
      needTime: filters.needTime && extras.times.length > 0,
      needLevel: filters.needLevel && Boolean(extras.level),
    };
    if (next.needTime !== filters.needTime || next.needLevel !== filters.needLevel) {
      setFilters(next);
    }
    setState(await fetchAll(userId, next));
    return true;
  };

  const leave = async () => {
    const { error } = await supabase.from('buddy_profiles').delete().eq('user_id', userId);
    if (error) {
      console.error('leave buddy failed:', error);
      return false;
    }
    setFilters(NO_FILTERS);
    setState(await fetchAll(userId, NO_FILTERS));
    return true;
  };

  return {
    userId,
    profile,
    loading,
    failed: ready ? state.failed : false,
    mine: ready ? state.mine : null,
    matches: ready ? state.matches : [],
    filters,
    setFilters,
    save,
    leave,
  };
}