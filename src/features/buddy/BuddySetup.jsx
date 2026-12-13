import { useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import {
  GOALS, INTERESTS, LEVELS, MAX_GOALS, MAX_INTERESTS, MAX_TIMES, STYLES, TIMES, UI,
} from './buddyData';

// Add the id if it's missing, remove it if present, and stop at `max`.
function toggle(list, id, max) {
  if (list.includes(id)) return list.filter((x) => x !== id);
  return list.length < max ? [...list, id] : list;
}

// A row of tappable chips. `single` = pick at most one (tap again to clear).
function Chips({ options, picked, max = 99, single = false, onToggle }) {
  const { localize } = useLanguage();
  return (
    <div className="bd-chips">
      {options.map((o) => {
        const on = picked.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            className="bd-chip"
            aria-pressed={on}
            disabled={!single && !on && picked.length >= max}
            onClick={() => onToggle(o.id)}
          >
            {o.emoji} {localize(o.label)}
          </button>
        );
      })}
    </div>
  );
}

export default function BuddySetup({ initial, onSave, onCancel }) {
  const { localize } = useLanguage();
  const [interests, setInterests] = useState(initial?.interests ?? []);
  const [goals, setGoals] = useState(initial?.goals ?? []);
  const [level, setLevel] = useState(initial?.level ?? null);
  const [times, setTimes] = useState(initial?.times ?? []);
  const [style, setStyle] = useState(initial?.style ?? null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setFailed(false);
    const ok = await onSave(interests, goals, { level, times, style });
    setSaving(false);
    if (!ok) setFailed(true);
  }

  return (
    <form className="bd-card" onSubmit={handleSubmit}>
      <h2 className="bd-h">{localize(UI.setupTitle)}</h2>

      <p className="bd-label">{localize(UI.pickInterests)}</p>
      <Chips
        options={INTERESTS}
        picked={interests}
        max={MAX_INTERESTS}
        onToggle={(id) => setInterests((p) => toggle(p, id, MAX_INTERESTS))}
      />

      <p className="bd-label">{localize(UI.pickGoals)}</p>
      <Chips
        options={GOALS}
        picked={goals}
        max={MAX_GOALS}
        onToggle={(id) => setGoals((p) => toggle(p, id, MAX_GOALS))}
      />

      <p className="bd-label">{localize(UI.pickLevel)}</p>
      <Chips
        single
        options={LEVELS}
        picked={level ? [level] : []}
        onToggle={(id) => setLevel((p) => (p === id ? null : id))}
      />

      <p className="bd-label">{localize(UI.pickTimes)}</p>
      <Chips
        options={TIMES}
        picked={times}
        max={MAX_TIMES}
        onToggle={(id) => setTimes((p) => toggle(p, id, MAX_TIMES))}
      />

      <p className="bd-label">{localize(UI.pickStyle)}</p>
      <Chips
        single
        options={STYLES}
        picked={style ? [style] : []}
        onToggle={(id) => setStyle((p) => (p === id ? null : id))}
      />

      <p className="bd-note">{localize(UI.privacy)}</p>
      {failed && <p className="bd-error">{localize(UI.error)}</p>}

      <div className="bd-actions">
        <button type="submit" className="bd-btn" disabled={saving || interests.length === 0}>
          {saving ? localize(UI.saving) : localize(UI.saveFind)}
        </button>
        {onCancel && (
          <button type="button" className="bd-btn bd-btn--ghost" onClick={onCancel}>
            {localize(UI.cancel)}
          </button>
        )}
      </div>
    </form>
  );
}