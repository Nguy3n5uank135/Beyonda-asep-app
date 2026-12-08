import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { AuthContext } from './authContext';

// Supabase wants an email. We build a private fake one from the username,
// so students never have to give a real email. Nothing is ever sent to it.
const EMAIL_DOMAIN = 'users.beyonda.app';
const toEmail = (username) => `${username.trim().toLowerCase()}@${EMAIL_DOMAIN}`;

// Turn a Supabase error into a short key we can translate (community.err_<key>).
function errorKey(error) {
  console.error('Supabase error:', error); // the real message, for debugging
  const msg = (error?.message || '').toLowerCase();
  if (msg.includes('invalid login')) return 'badLogin';
  if (msg.includes('already registered') || msg.includes('already been registered')) return 'taken';
  if (msg.includes('invalid_code')) return 'invalidCode';
  return 'generic';
}

async function fetchProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nickname, school_id')
    .eq('id', userId)
    .maybeSingle();
  if (error) console.error(error);
  return data ?? null;
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = still checking, null = signed out
  const [loaded, setLoaded] = useState(null);        // { userId, profile }
  const [acting, setActing] = useState(false);       // true while a login/signup request runs

  // Supabase tells us whenever the user signs in or out (and once at startup).
  // Only store the session here; never call the database inside this callback.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session ? session.user.id : null;

  // When we know who is signed in, load their profile.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetchProfile(userId).then((profile) => {
      if (!cancelled) setLoaded({ userId, profile });
    });
    return () => { cancelled = true; };
  }, [userId]);

  // undefined = not loaded yet, null = signed in but no profile, object = ready
  const profile = userId !== null && loaded?.userId === userId ? loaded.profile : undefined;
  const loading = !acting && (session === undefined || (userId !== null && profile === undefined));

  // Wrap an action so `acting` is true while it runs.
  const act = async (fn) => {
    setActing(true);
    try {
      return await fn();
    } finally {
      setActing(false);
    }
  };

  const createProfile = async ({ nickname, code }) => {
    const { error } = await supabase.rpc('create_profile', { p_nickname: nickname, p_code: code });
    if (error) return { error: errorKey(error) };
    const { data } = await supabase.auth.getSession();
    const id = data.session?.user.id;
    if (id) setLoaded({ userId: id, profile: await fetchProfile(id) });
    return {};
  };

  const signIn = ({ username, password }) =>
    act(async () => {
      const { error } = await supabase.auth.signInWithPassword({
        email: toEmail(username),
        password,
      });
      return error ? { error: errorKey(error) } : {};
    });

  const signUp = ({ username, password, nickname, code }) =>
    act(async () => {
      const { error } = await supabase.auth.signUp({ email: toEmail(username), password });
      if (error) return { error: errorKey(error) };
      return createProfile({ nickname, code });
    });

  // For someone who is signed in but has no profile yet (e.g. a wrong code the first time).
  const finishProfile = (args) => act(() => createProfile(args));

  const signOut = async () => {
    await supabase.auth.signOut();
    setLoaded(null);
  };

  const value = {
    session, profile, userId, loading, acting,
    signIn, signUp, finishProfile, signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}