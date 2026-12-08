import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { isSupabaseConfigured } from '../../lib/supabaseClient';
import { useBuddy } from './useBuddy';
import BuddyChat from './BuddyChat';

function BuddyForm({ initial, onSave, onCancel }) {
  const { t } = useLanguage();
  const [text, setText] = useState(initial?.description ?? '');
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFailed(false);
    const ok = await onSave(text);
    setSaving(false);
    if (!ok) setFailed(true);
  };

  return (
    <form className="buddy-form" onSubmit={submit}>
      <label>
        {t('buddy.descLabel')}
        <textarea
          required
          rows={6}
          minLength={10}
          maxLength={500}
          placeholder={t('buddy.descPlaceholder')}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      <p className="buddy-note">{text.length}/500 · {t('buddy.descHint')}</p>
      <p className="buddy-note">{t('buddy.privacyNote')}</p>
      {failed && <p className="buddy-error">{t('community.actionError')}</p>}

      <div className="buddy-actions">
        <button type="submit" disabled={saving || text.trim().length < 10}>
          {saving ? t('community.loading') : t('buddy.saveFind')}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel}>
            {t('buddy.cancel')}
          </button>
        )}
      </div>
    </form>
  );
}

export default function BuddyPage() {
  const { t } = useLanguage();
  const { userId, profile, loading, failed, mine, matches, save } = useBuddy();
  const [editing, setEditing] = useState(false);
  const [chatWith, setChatWith] = useState(null);

  const header = (
    <>
      <h1 className="page-title">{t('sections.buddy.title')}</h1>
      <p className="page-description">{t('buddy.intro')}</p>
    </>
  );

  if (!isSupabaseConfigured) {
    return (
      <>
        {header}
        <p>{t('community.notConfigured')}</p>
      </>
    );
  }

  if (loading) {
    return (
      <>
        {header}
        <p>{t('community.loading')}</p>
      </>
    );
  }

  if (!userId || !profile) {
    return (
      <>
        {header}
        <p>{t('buddy.loginNeeded')}</p>
        <Link to="/community">{t('buddy.goLogin')}</Link>
      </>
    );
  }

  if (failed) {
    return (
      <>
        {header}
        <p className="buddy-error">{t('community.loadError')}</p>
      </>
    );
  }

  const handleSave = async (text) => {
    const ok = await save(text);
    if (ok) setEditing(false);
    return ok;
  };

  if (!mine || editing) {
    return (
      <>
        {header}
        <BuddyForm
          initial={mine}
          onSave={handleSave}
          onCancel={mine ? () => setEditing(false) : undefined}
        />
      </>
    );
  }

  if (chatWith) {
    return (
      <>
        {header}
        <BuddyChat
          key={chatWith.user_id}
          userId={userId}
          other={chatWith}
          onBack={() => setChatWith(null)}
        />
      </>
    );
  }

  return (
    <>
      {header}

      <div className="buddy-card buddy-me">
        <strong>{t('buddy.yourDescription')}</strong>
        <p>{mine.description}</p>
        <button onClick={() => setEditing(true)}>{t('buddy.edit')}</button>
      </div>

      <h2>{t('buddy.matches')}</h2>
      {matches.length === 0 && <p>{t('buddy.noMatches')}</p>}

      <ul className="buddy-list">
        {matches.map((m) => (
          <li key={m.user_id} className="buddy-card">
            <div className="buddy-card-head">
              <strong>{m.nickname}</strong>
              <span className="buddy-score">{Math.round(m.similarity * 100)}%</span>
            </div>
            <p>{m.description}</p>
            <button onClick={() => setChatWith(m)}>{t('buddy.chat')}</button>
          </li>
        ))}
      </ul>
    </>
  );
}