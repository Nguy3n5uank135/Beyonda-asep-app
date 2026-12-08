import { useEffect, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { useMascot } from './useMascot';
import MascotChat from './MascotChat';
import MascotAvatar from './MascotAvatar';

export default function MascotPage() {
  const { t } = useLanguage();
  const {
    unread,
    markRead,
    limitMin,
    usedMin,
    effectiveLimit,
    setLimit,
    clearMoods,
    name,
    setName,
    mood,
  } = useMascot();

  const [draft, setDraft] = useState(limitMin ? String(limitMin) : '');
  const [saved, setSaved] = useState(false);
  const [cleared, setCleared] = useState(false);
  const [nameDraft, setNameDraft] = useState(name);
  const [nameSaved, setNameSaved] = useState(false);

  useEffect(() => {
    if (unread) markRead();
  }, [unread, markRead]);

  const onSave = (e) => {
    e.preventDefault();
    setLimit(draft);
    setSaved(true);
  };

  const onSaveName = (e) => {
    e.preventDefault();
    setName(nameDraft);
    setNameSaved(true);
  };

  const onResetName = () => {
    setName('');
    setNameDraft(t('mascot.name'));
    setNameSaved(true);
  };

  const onClear = () => {
    if (!window.confirm(t('mascot.clearConfirm'))) return;
    clearMoods();
    setCleared(true);
  };

  return (
    <>
      <div className="mascot-hero">
        <MascotAvatar size={76} mood={mood} bob />
        <div>
          <h1 className="page-title">{name}</h1>
          <p className="page-description">{t('mascot.subtitle')}</p>
        </div>
      </div>

      <section className="mascot-page">
        <MascotChat />

        <div className="mascot-card">
          <h2>{t('mascot.renameTitle')}</h2>
          <form onSubmit={onSaveName} className="mascot-limit-form">
            <label>
              {t('mascot.renameLabel')}
              <input
                type="text"
                maxLength={20}
                value={nameDraft}
                placeholder={t('mascot.name')}
                onChange={(e) => {
                  setNameDraft(e.target.value);
                  setNameSaved(false);
                }}
              />
            </label>
            <button type="submit">{nameSaved ? t('mascot.saved') : t('mascot.save')}</button>
            <button type="button" onClick={onResetName}>
              {t('mascot.renameReset')}
            </button>
          </form>
          <p className="mascot-note">{t('mascot.renameHint')}</p>
        </div>

        <div className="mascot-card">
          <h2>{t('mascot.settingsTitle')}</h2>
          <form onSubmit={onSave} className="mascot-limit-form">
            <label>
              {t('mascot.limitLabel')}
              <input
                type="number"
                min="0"
                max="1440"
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
            <button type="submit">{saved ? t('mascot.saved') : t('mascot.save')}</button>
          </form>
          {effectiveLimit > 0 && (
            <p>
              {t('mascot.usedToday')}: {Math.round(usedMin)} / {effectiveLimit} {t('mascot.min')}
              <br />
              <progress max={effectiveLimit} value={Math.min(usedMin, effectiveLimit)} />
            </p>
          )}
          <p className="mascot-note">{t('mascot.honestNote')}</p>
        </div>

        <div className="mascot-card">
          <h2>{t('mascot.moodTitle')}</h2>
          <p className="mascot-note">{t('mascot.moodPrivate')}</p>
          <button type="button" onClick={onClear}>
            {cleared ? t('mascot.cleared') : t('mascot.clearMoods')}
          </button>
        </div>
      </section>
    </>
  );
}