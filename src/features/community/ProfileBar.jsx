import { useLanguage } from '../../i18n/useLanguage';
import { getSchool } from './communityData';
import { useAuth } from './useAuth';

export default function ProfileBar() {
  const { t, localize } = useLanguage();
  const { profile, signOut } = useAuth();
  const school = getSchool(profile.school_id);

  return (
    <div className="cm-box cm-row">
      <span>
        👤 {t('community.youAre', {
          nickname: profile.nickname,
          school: school ? localize(school.name) : '',
        })}
      </span>
      <button className="btn" onClick={signOut}>{t('community.logout')}</button>
    </div>
  );
}