import { useState } from 'react';
import { MASCOTS, NAME_MAX, UI, isBlocked } from './mascotData';
import { useMascot } from './useMascot';
import { useSay } from './useSay';

export default function MascotSetup({ onSaved }) {
  const { profile, saveProfile } = useMascot();
  const say = useSay();
  const [mascotId, setMascotId] = useState(profile.mascotId);
  const [name, setName] = useState(profile.name);
  const [blocked, setBlocked] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (isBlocked(name)) {
      setBlocked(true);
      setSaved(false);
      return;
    }
    setBlocked(false);
    saveProfile({ mascotId, name });
    setSaved(true);
    onSaved?.();
  }

  return (
    <form className="mc-setup" onSubmit={handleSubmit}>
      <p className="mc-label">{say(UI.pickLook)}</p>
      <div className="mc-looks">
        {MASCOTS.map((m) => (
          <button
            key={m.id}
            type="button"
            className="mc-look"
            aria-pressed={m.id === mascotId}
            onClick={() => {
              setMascotId(m.id);
              setSaved(false);
            }}
          >
            {m.emoji}
          </button>
        ))}
      </div>

      <label className="mc-label" htmlFor="mc-name">
        {say(UI.nameLabel)}
      </label>
      <input
        id="mc-name"
        className="mc-input"
        value={name}
        maxLength={NAME_MAX}
        onChange={(e) => {
          setName(e.target.value);
          setSaved(false);
        }}
      />
      <p className="mc-hint">{say(UI.nameHint)}</p>
      {blocked && <p className="mc-error">{say(UI.nameBlocked)}</p>}

      <button type="submit" className="mc-btn">
        {saved ? say(UI.saved) : say(UI.save)}
      </button>
    </form>
  );
}