import { Outlet } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { isSupabaseConfigured } from '../../lib/supabaseClient';
import { useAuth } from './useAuth';
import AuthForm from './AuthForm';

// Decides what to show: loading, the login form, or the real Community pages.
// (AuthProvider now lives in App.jsx so Buddy can use it too.)
export default function CommunityLayout() {
  const { t } = useLanguage();
  const { loading, session, profile } = useAuth();

  if (!isSupabaseConfigured) return <p className="notice">{t('community.notConfigured')}</p>;
  if (loading) return <p className="cm-muted">{t('community.loading')}</p>;
  if (!session || !profile) return <AuthForm />;
  return <Outlet />; // renders the matched child route (CommunityPage or ClubPage)
}