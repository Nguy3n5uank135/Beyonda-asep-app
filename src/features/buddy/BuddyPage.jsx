import { useState } from 'react';
import { Link } from 'react-router-dom';
import './buddy.css';
import { useLanguage } from '../../i18n/useLanguage';
import { isSupabaseConfigured } from '../../lib/supabaseClient';
import AuthForm from '../community/AuthForm';
import BuddySetup from './BuddySetup';
import { GOALS, INTERESTS, LEVELS, STYLES, TIMES, UI } from './buddyData';
import { useBuddy } from './useBuddy';

export default function BuddyPage() {
  const { t, localize } = useLanguage();
  const { userId, profile, loading, failed, mine, matches, filters, setFilters, save, leave } =
    useBuddy();
  const [editing, setEditing] = useState(false);

  // ["music","tech"] -> "🎵 Music, 💻 Tech & coding"
  const names = (ids, list) =>
    ids
      .map((id) => list.find((x) => x.id === id))
      .filter(Boolean)
      .map((x) => `${x.emoji} ${localize(x.label)}`)
      .join(localize(UI.separator));

  const header = (
    <>
      <h1 className="page-title">{t('sections.buddy.title')}</h1>
      <p className="page-description">{localize(UI.intro)}</p>
    </>
  );

  if (!isSupabaseConfigured) {
    return (
      <>
        {header}
        <p className="notice">{t('community.notConfigured')}</p>
      </>
    );
  }

  if (loading) {
    return (
      <>
        {header}
        <p className="cm-muted">{t('community.loading')}</p>
      </>
    );
  }

  // Same login as Community: not signed in, or signed in without a profile yet.
  if (!userId || !profile) {
    return (
      <>
        {header}
        <AuthForm />
      </>
    );
  }

  if (failed) {
    return (
      <>
        {header}
        <p className="bd-error">{localize(UI.loadError)}</p>
      </>
    );
  }

  async function handleSave(interests, goals, extras) {
    const ok = await save(interests, goals, extras);
    if (ok) setEditing(false);
    return ok;
  }

  async function handleLeave() {
    if (window.confirm(localize(UI.leaveConfirm))) {
      await leave();
      setEditing(false);
    }
  }

  // No picks yet, or editing: show the picker.
  if (!mine || editing) {
    return (
      <>
        {header}
        <BuddySetup
          initial={mine}
          onSave={handleSave}
          onCancel={mine ? () => setEditing(false) : undefined}
        />
      </>
    );
  }

  const hasTimes = mine.times.length > 0;
  const hasLevel = Boolean(mine.level);

  return (
    <>
      {header}

      <section className="bd-card">
        <h2 className="bd-h">{localize(UI.yourPicks)}</h2>
        <p>{names(mine.interests, INTERESTS)}</p>
        {mine.goals.length > 0 && <p>{names(mine.goals, GOALS)}</p>}
        {hasLevel && <p>{names([mine.level], LEVELS)}</p>}
        {hasTimes && <p>{names(mine.times, TIMES)}</p>}
        {mine.style && <p>{names([mine.style], STYLES)}</p>}
        <div className="bd-actions">
          <button type="button" className="bd-btn" onClick={() => setEditing(true)}>
            {localize(UI.edit)}
          </button>
          <button type="button" className="bd-btn bd-btn--ghost" onClick={handleLeave}>
            {localize(UI.leave)}
          </button>
        </div>
        <p className="bd-note">{localize(UI.privacy)}</p>
      </section>

      <h2 className="bd-h">{localize(UI.matches)}</h2>

      <fieldset className="bd-filters">
        <legend>{localize(UI.filtersTitle)}</legend>
        <label className={hasTimes ? '' : 'bd-off'}>
          <input
            type="checkbox"
            disabled={!hasTimes}
            checked={filters.needTime}
            onChange={(e) => setFilters({ ...filters, needTime: e.target.checked })}
          />{' '}
          {localize(UI.needTime)}
        </label>
        <label className={hasLevel ? '' : 'bd-off'}>
          <input
            type="checkbox"
            disabled={!hasLevel}
            checked={filters.needLevel}
            onChange={(e) => setFilters({ ...filters, needLevel: e.target.checked })}
          />{' '}
          {localize(UI.needLevel)}
        </label>
        {(!hasTimes || !hasLevel) && <p className="bd-note">{localize(UI.filterNeedsPick)}</p>}
      </fieldset>

      {matches.length === 0 && <p className="cm-muted">{localize(UI.noMatches)}</p>}

      <ul className="bd-list">
        {matches.map((m) => (
          <li key={m.buddy_id} className="bd-card">
            <div className="bd-match-head">
              <strong>{m.nickname}</strong>
              <Link
                to={`/buddy/chat/${m.buddy_id}`}
                state={{ nickname: m.nickname }}
                className="bd-btn bd-btn--small"
              >
                💬 {localize(UI.message)}
              </Link>
            </div>
            <p>
              {localize(UI.bothLike)}: {names(m.shared_interests, INTERESTS)}
            </p>
            {m.shared_goals.length > 0 && (
              <p>
                {localize(UI.bothWant)}: {names(m.shared_goals, GOALS)}
              </p>
            )}
            {m.shared_times.length > 0 && (
              <p>
                {localize(UI.bothFree)}: {names(m.shared_times, TIMES)}
              </p>
            )}
            {m.same_level && (
              <p>
                {localize(UI.bothLevel)}: {names([m.same_level], LEVELS)}
              </p>
            )}
            {m.same_style && (
              <p>
                {localize(UI.bothStyle)}: {names([m.same_style], STYLES)}
              </p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}