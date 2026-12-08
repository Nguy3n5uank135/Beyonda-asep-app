import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { useAuth } from './useAuth';

const USERNAME_OK = /^[a-zA-Z0-9_]{3,20}$/;

export default function AuthForm() {
  const { t } = useLanguage();
  const { session, acting, signIn, signUp, finishProfile, signOut } = useAuth();

  // Signed in but no school yet -> only ask for nickname + code.
  const needsProfile = Boolean(session) && !acting;

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';
  const nickLen = nickname.trim().length;
  const nicknameOk = nickLen >= 2 && nickLen <= 24;
  const codeOk = code.trim().length > 0;

  let valid;
  if (needsProfile) valid = nicknameOk && codeOk;
  else if (isSignup) valid = USERNAME_OK.test(username) && password.length >= 8 && nicknameOk && codeOk;
  else valid = Boolean(username.trim() && password);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!valid || acting) return;
    setError('');
    let result;
    if (needsProfile) result = await finishProfile({ nickname, code });
    else if (isSignup) result = await signUp({ username, password, nickname, code });
    else result = await signIn({ username, password });
    setError(result?.error ?? '');
  }

  const switchMode = () => {
    setError('');
    setMode(isSignup ? 'login' : 'signup');
  };

  return (
    <div className="cm-page cm-auth">
      <h1 className="page-title">
        {needsProfile ? t('community.finishTitle') : t('community.authTitle')}
      </h1>
      <p className="page-description">
        {needsProfile ? t('community.finishIntro') : t('community.authIntro')}
      </p>

      <form className="cm-box" onSubmit={handleSubmit}>
        {!needsProfile && (
          <>
            <label className="cm-label">
              {t('community.username')}
              <input
                value={username}
                maxLength={20}
                autoComplete="username"
                autoCapitalize="none"
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
            {isSignup && <p className="cm-muted">{t('community.usernameHint')}</p>}

            <label className="cm-label">
              {t('community.password')}
              <input
                type="password"
                value={password}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {isSignup && <p className="cm-muted">{t('community.passwordHint')}</p>}
          </>
        )}

        {(needsProfile || isSignup) && (
          <>
            <label className="cm-label">
              {t('community.nickname')}
              <input
                value={nickname}
                maxLength={24}
                onChange={(e) => setNickname(e.target.value)}
              />
            </label>
            <p className="cm-muted">{t('community.nicknameHint')}</p>

            <label className="cm-label">
              {t('community.schoolCode')}
              <input
                value={code}
                autoCapitalize="characters"
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
            <p className="cm-muted">{t('community.schoolCodeHint')}</p>
          </>
        )}

        {error && <p className="notice" role="alert">{t(`community.err_${error}`)}</p>}

        <button className="btn" type="submit" disabled={!valid || acting}>
          {needsProfile ? t('community.save') : isSignup ? t('community.signup') : t('community.login')}
        </button>
      </form>

      {needsProfile ? (
        <button type="button" className="cm-link-btn" onClick={signOut}>
          {t('community.logout')}
        </button>
      ) : (
        <p className="cm-muted">
          {isSignup ? t('community.haveAccount') : t('community.noAccount')}{' '}
          <button type="button" className="cm-link-btn cm-underline" onClick={switchMode}>
            {isSignup ? t('community.login') : t('community.signup')}
          </button>
        </p>
      )}
    </div>
  );
}