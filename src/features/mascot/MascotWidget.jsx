import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { useMascot } from './useMascot';
import MascotChat from './MascotChat';
import MascotAvatar from './MascotAvatar';

export default function MascotWidget() {
  const { t } = useLanguage();
  const { unread, markRead, name, tm, mood } = useMascot();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open && unread) markRead();
  }, [open, unread, markRead]);

  if (pathname === '/mascot') return null; // the page already shows the same chat

  return (
    <>
      {open && (
        <div className="mascot-panel" role="dialog" aria-label={name}>
          <div className="mascot-panel-head">
            <strong>
              <MascotAvatar size={28} mood={mood} />
              {name}
            </strong>
            <span>
              <Link to="/mascot" onClick={() => setOpen(false)}>
                {t('mascot.fullPage')}
              </Link>{' '}
              <button type="button" onClick={() => setOpen(false)} aria-label={t('mascot.close')}>
                ✕
              </button>
            </span>
          </div>
          <MascotChat compact />
        </div>
      )}
      <button
        type="button"
        className="mascot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={tm('mascot.open')}
      >
        <MascotAvatar size={46} mood={mood} bob={!open} />
        {!open && unread > 0 && <span className="mascot-dot">{unread}</span>}
      </button>
    </>
  );
}