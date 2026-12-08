import { useCallback, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { MascotContext } from './mascotContext';
import { useScreenTime } from './useScreenTime';
import {
  MOODS,
  ROUTES,
  clearMoods,
  communityUrl,
  finderLinks,
  hobbyLinks,
  kitLinks,
  randomIdeaKey,
  saveMood,
  suggestHobby,
} from './mascotData';

const NAME_KEY = 'mascot.name';
const NAME_MAX = 20;

export default function MascotProvider({ children }) {
  const { t } = useLanguage();
  const idRef = useRef(1);
  const lastHobbyRef = useRef(null); // { name, category } of the last suggestion
  const [messages, setMessages] = useState([
    { id: 1, from: 'mascot', textKey: 'mascot.greeting' },
  ]);
  const [unread, setUnread] = useState(0);
  const [mood, setMood] = useState('happy'); // 'happy' | 'caring' | 'sleepy'

  // Custom name: device only
  const [customName, setCustomName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const name = customName || t('mascot.name');

  // t() that also fills in {name}
  const tm = useCallback((key) => t(key).replaceAll('{name}', name), [t, name]);

  const setName = useCallback((value) => {
    const clean = String(value ?? '').trim().slice(0, NAME_MAX);
    try {
      if (clean) localStorage.setItem(NAME_KEY, clean);
      else localStorage.removeItem(NAME_KEY);
    } catch {
      // storage blocked: name only lasts until reload
    }
    setCustomName(clean);
  }, []);

  const add = useCallback((msg) => {
    const id = ++idRef.current;
    setMessages((m) => [...m, { id, ...msg }]);
  }, []);
  const say = useCallback((text, extra) => add({ from: 'mascot', text, ...extra }), [add]);

  const onNudge = useCallback(
    (kind, { usedMin, limit }) => {
      const nums = `(${usedMin}/${limit} ${t('mascot.min')})`;
      const tail = `${t('mascot.tryOffline')} ${t(randomIdeaKey())}`;
      if (kind === 'near') {
        setMood('happy');
        say(`${t('mascot.nudgeNear')} ${nums} ${tail}`);
      } else {
        setMood('sleepy');
        say(`${t('mascot.nudgeLimit')} ${nums} ${tail}`, { action: 'extend' });
      }
      setUnread((u) => u + 1);
    },
    [say, t]
  );

  const { limitMin, usedMin, effectiveLimit, setLimit, addFiveMinutes } =
    useScreenTime(onNudge);

  const ask = useCallback(
    (kind) => {
      setMood('happy');
      add({ from: 'me', text: t(`mascot.q${kind}`) });
      switch (kind) {
        case 'Hobby': {
          const h = suggestHobby(lastHobbyRef.current?.name);
          if (!h) {
            say(t('mascot.noHobby'), { links: finderLinks() });
            break;
          }
          lastHobbyRef.current = { name: h.name, category: h.category };
          const adult = h.needsSupervision ? ` ${t('mascot.askAdult')}` : '';
          say(`${t('mascot.hobbyIntro')} ${h.name}.${adult}`, { links: hobbyLinks(h) });
          break;
        }
        case 'Bored':
          say(`${t('mascot.boredIntro')} ${t(randomIdeaKey())}`, {
            links: [...kitLinks(), { labelKey: 'linkCommunity', to: ROUTES.community }],
          });
          break;
        case 'People':
          say(t('mascot.peopleText'), {
            links: [
              {
                labelKey: 'linkCommunity',
                to: communityUrl(lastHobbyRef.current?.category),
              },
              { labelKey: 'linkBuddy', to: ROUTES.buddy },
            ],
          });
          break;
        case 'Mood':
          say(t('mascot.moodAsk'), { picker: true });
          break;
        case 'Time': {
          const used = Math.round(usedMin);
          const links = [{ labelKey: 'linkSettings', to: ROUTES.mascot }];
          if (!limitMin) {
            say(`${t('mascot.timeToday')} ${used} ${t('mascot.min')}. ${t('mascot.timeNoLimit')}`, { links });
          } else {
            say(
              `${t('mascot.timeToday')} ${used} / ${effectiveLimit} ${t('mascot.min')}. ${t('mascot.timeHonest')}`,
              { links }
            );
          }
          break;
        }
        default:
          break;
      }
    },
    [add, say, t, usedMin, limitMin, effectiveLimit]
  );

  const chooseMood = useCallback(
    (value) => {
      const picked = MOODS.find((m) => m.value === value);
      if (!picked) return;
      setMessages((m) => m.map((x) => (x.picker ? { ...x, used: true } : x)));
      add({ from: 'me', text: `${picked.emoji} ${t(`mascot.mood${value}`)}` });
      saveMood(value); // device only
      setMood(value <= 2 ? 'caring' : 'happy');
      say(t(`mascot.moodReply${value}`));
      if (value <= 2) say(t('mascot.moodAdult'));
    },
    [add, say, t]
  );

  const extend = useCallback(() => {
    addFiveMinutes();
    setMood('happy');
    setMessages((m) => m.map((x) => (x.action === 'extend' ? { ...x, used: true } : x)));
    add({ from: 'me', text: t('mascot.extendYes') });
    say(t('mascot.extendReply'));
  }, [addFiveMinutes, add, say, t]);

  const markRead = useCallback(() => setUnread(0), []);

  const value = useMemo(
    () => ({
      messages,
      unread,
      markRead,
      ask,
      chooseMood,
      extend,
      limitMin,
      usedMin,
      effectiveLimit,
      setLimit,
      clearMoods,
      name,
      setName,
      tm,
      mood,
    }),
    [messages, unread, markRead, ask, chooseMood, extend, limitMin, usedMin, effectiveLimit, setLimit, name, setName, tm, mood]
  );

  return <MascotContext.Provider value={value}>{children}</MascotContext.Provider>;
}