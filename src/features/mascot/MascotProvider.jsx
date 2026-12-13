import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MascotContext } from './mascotContext';
import {
  DEFAULT_NAME,
  MASCOTS,
  MOODS,
  NAME_MAX,
  REPLIES,
  detectIntent,
  moodReplyFor,
} from './mascotData';

const PROFILE_KEY = 'beyonda.mascot';
const MOOD_KEY = 'beyonda.moods'; // stays on this device only

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the app still works, it just won't remember
  }
}

export default function MascotProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    load(PROFILE_KEY, { mascotId: MASCOTS[0].id, name: DEFAULT_NAME, chosen: false })
  );
  const [messages, setMessages] = useState([]); // chat is kept in memory only
  const [isOpen, setIsOpen] = useState(false);
  const nextId = useRef(1);

  useEffect(() => {
    save(PROFILE_KEY, profile);
  }, [profile]);

  const mascot = MASCOTS.find((m) => m.id === profile.mascotId) ?? MASCOTS[0];

  const add = useCallback((list) => {
    const withIds = list.map((m) => ({ ...m, id: nextId.current++ }));
    setMessages((prev) => [...prev, ...withIds]);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    if (profile.chosen && messages.length === 0) add(REPLIES.greeting);
  }, [profile.chosen, messages.length, add]);

  const close = useCallback(() => setIsOpen(false), []);

  const saveProfile = useCallback(
    ({ mascotId, name }) => {
      const clean = name.trim().slice(0, NAME_MAX) || DEFAULT_NAME;
      setProfile({ mascotId, name: clean, chosen: true });
      if (messages.length === 0) add(REPLIES.greeting);
    },
    [messages.length, add]
  );

  const send = useCallback(
    (raw) => {
      const text = raw.trim().slice(0, 200);
      if (!text) return;
      add([{ from: 'user', raw: text }, ...REPLIES[detectIntent(text)]]);
    },
    [add]
  );

  const sendChip = useCallback(
    (chip) => add([{ from: 'user', text: chip.label }, ...REPLIES[chip.id]]),
    [add]
  );

  const pickMood = useCallback(
    (level) => {
      const day = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
      const log = load(MOOD_KEY, []);
      save(MOOD_KEY, [...log, { day, level }].slice(-60));
      const emoji = MOODS.find((m) => m.level === level)?.emoji ?? '';
      add([{ from: 'user', raw: emoji }, ...moodReplyFor(level)]);
    },
    [add]
  );

  const value = useMemo(
    () => ({ profile, mascot, messages, isOpen, open, close, saveProfile, send, sendChip, pickMood }),
    [profile, mascot, messages, isOpen, open, close, saveProfile, send, sendChip, pickMood]
  );

  return <MascotContext.Provider value={value}>{children}</MascotContext.Provider>;
} 