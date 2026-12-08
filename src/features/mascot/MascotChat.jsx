import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { useMascot } from './useMascot';
import { MOODS } from './mascotData';
import MascotAvatar from './MascotAvatar';

const QUICK = ['Hobby', 'Bored', 'People', 'Mood', 'Time'];

function MascotLink({ to, children }) {
  if (/^https?:\/\//.test(to)) {
    return (
      <a className="mascot-link" href={to} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className="mascot-link" to={to.startsWith('#') ? to.slice(1) : to}>
      {children}
    </Link>
  );
}

export default function MascotChat({ compact = false }) {
  const { t } = useLanguage();
  const { messages, ask, chooseMood, extend, tm, mood } = useMascot();
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <div className={`mascot-chat${compact ? ' is-compact' : ''}`}>
      <div className="mascot-msgs" ref={listRef} aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`mascot-row${m.from === 'me' ? ' is-mine' : ''}`}>
            {m.from === 'mascot' && (
              <span className="mascot-avatar">
                <MascotAvatar size={34} mood={mood} />
              </span>
            )}
            <div className="mascot-bubble">
              <p>{m.textKey ? tm(m.textKey) : m.text}</p>

              {m.links?.length > 0 && (
                <div className="mascot-links">
                  {m.links.map((l) => (
                    <MascotLink key={l.labelKey + l.to} to={l.to}>
                      {t(`mascot.${l.labelKey}`)}
                    </MascotLink>
                  ))}
                </div>
              )}

              {m.picker && !m.used && (
                <div className="mascot-moods">
                  {MOODS.map((md) => (
                    <button
                      key={md.value}
                      type="button"
                      aria-label={t(`mascot.mood${md.value}`)}
                      title={t(`mascot.mood${md.value}`)}
                      onClick={() => chooseMood(md.value)}
                    >
                      {md.emoji}
                    </button>
                  ))}
                </div>
              )}

              {m.action === 'extend' && !m.used && (
                <div className="mascot-links">
                  <button type="button" className="mascot-extend" onClick={extend}>
                    {t('mascot.extendBtn')}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mascot-quick">
        {QUICK.map((k) => (
          <button key={k} type="button" onClick={() => ask(k)}>
            {t(`mascot.q${k}`)}
          </button>
        ))}
      </div>
    </div>
  );
}