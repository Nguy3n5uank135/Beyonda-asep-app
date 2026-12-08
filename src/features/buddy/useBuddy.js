import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';
import { useAuth } from '../community/useAuth';

async function fetchAll(userId) {
  const { data: mine, error: e1 } = await supabase
    .from('buddy_profiles')
    .select('user_id, nickname, description')
    .eq('user_id', userId)
    .maybeSingle();
  if (e1) {
    console.error(e1);
    return { userId, failed: true, mine: null, matches: [] };
  }
  if (!mine) return { userId, failed: false, mine: null, matches: [] };

  const { data: matches, error: e2 } = await supabase.rpc('match_buddies', {
    match_count: 10,
    min_similarity: 0.75,
  });
  if (e2) {
    console.error(e2);
    return { userId, failed: true, mine, matches: [] };
  }
  return { userId, failed: false, mine, matches: matches || [] };
}

export function useBuddy() {
  const { userId, profile, loading: authLoading } = useAuth();
  const [state, setState] = useState(null);

  useEffect(() => {
    if (!userId || !isSupabaseConfigured) return;
    let cancelled = false;
    fetchAll(userId).then((r) => {
      if (!cancelled) setState(r);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const ready = userId && state?.userId === userId;
  const loading = Boolean(authLoading || (userId && isSupabaseConfigured && !ready));

  // The Edge Function creates the embedding and saves the row.
  const save = async (description) => {
    const { data, error } = await supabase.functions.invoke('embed-buddy', {
      body: { description: description.trim() },
    });

    if (error || data?.error) {
      // Read the function's real reply so we can see why it failed
      let detail = data;
      try {
        detail = await error?.context?.json();
      } catch {
        /* no body */
      }
      console.error('embed-buddy failed:', error?.name, error?.message, detail);
      return false;
    }

    setState(await fetchAll(userId));
    return true;
  };

  return {
    userId,
    profile,
    loading,
    failed: ready ? state.failed : false,
    mine: ready ? state.mine : null,
    matches: ready ? state.matches : [],
    save,
  };
}