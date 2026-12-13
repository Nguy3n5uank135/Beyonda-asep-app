import './mascot.css';
import MascotAvatar from './MascotAvatar';
import MascotChat from './MascotChat';
import MascotSetup from './MascotSetup';
import { UI } from './mascotData';
import { useMascot } from './useMascot';
import { useSay } from './useSay';

export default function MascotWidget() {
  const { isOpen, open, close, profile } = useMascot();
  const say = useSay();

  return (
    <div className="mc-widget">
      {isOpen ? (
        <section className="mc-panel" role="dialog" aria-label={say(UI.title)}>
          <header className="mc-head">
            <MascotAvatar size={32} />
            <strong>{profile.chosen ? profile.name : say(UI.setupTitle)}</strong>
            <button type="button" className="mc-x" onClick={close} aria-label={say(UI.close)}>
              ✕
            </button>
          </header>

          {profile.chosen ? (
            <MascotChat />
          ) : (
            <div className="mc-setup-wrap">
              <MascotSetup />
            </div>
          )}

          <p className="mc-disclaimer">{say(UI.disclaimer)}</p>
        </section>
      ) : (
        <button type="button" className="mc-fab" onClick={open} aria-label={say(UI.open)}>
          <MascotAvatar size={48} />
        </button>
      )}
    </div>
  );
}