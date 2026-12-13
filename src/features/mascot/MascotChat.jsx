import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MascotAvatar from './MascotAvatar';
import { CHIPS, HELPLINES, MOODS, UI } from './mascotData';
import { useMascot } from './useMascot';
import { useSay } from './useSay';

function Helplines({ say }) {
  if (HELPLINES.length === 0) return <p className="mc-help">{say(UI.noHelplines)}</p>;
  return (
    <ul className="mc-help">
      {HELPLINES.map((h, i) => (
        <li key={i}>
          {say(h.name)}: {h.contact}
        </li>
      ))}
    </ul>
  );
}

export default function MascotChat() {
  const { messages, send, sendChip, pickMood, close } = useMascot();
  const say = useSay();
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);
  const lastId = messages.length ? messages[messages.length - 1].id : null;

  // Keep the newest message in view (scroll the chat box, not the page).
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function handleSubmit(e) {
    e.preventDefault();
    send(draft);
    setDraft('');
  }

  return (
    <div className="mc-chat">
      <div className="mc-list" ref={listRef} aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`mc-row mc-${m.from}`}>
            {m.from === 'mascot' && <MascotAvatar size={28} />}
            <div className="mc-bubble">
              <p>{m.raw ?? say(m.text)}</p>
              {m.link && (
                <Link className="mc-link" to={m.link.to} onClick={close}>
                  {say(m.link.label)} →
                </Link>
              )}
              {m.showHelplines && <Helplines say={say} />}
              {m.moodPicker && m.id === lastId && (
                <div className="mc-moods" role="group" aria-label={say(UI.moodLabel)}>
                  {MOODS.map((mood) => (
                    <button
                      key={mood.level}
                      type="button"
                      className="mc-mood"
                      onClick={() => pickMood(mood.level)}
                    >
                      {mood.emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mc-chips">
        {CHIPS.map((chip) => (
          <button key={chip.id} type="button" className="mc-chip" onClick={() => sendChip(chip)}>
            {say(chip.label)}
          </button>
        ))}
      </div>

      <form className="mc-form" onSubmit={handleSubmit}>
        <input
          className="mc-input"
          value={draft}
          maxLength={200}
          placeholder={say(UI.placeholder)}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" className="mc-btn">
          {say(UI.send)}
        </button>
      </form>
    </div>
  );
}