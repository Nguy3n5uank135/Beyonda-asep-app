import { useCallback, useMemo } from 'react';
import { useLocalStorage } from '../../utils/useLocalStorage';
import { STORAGE_KEY, dateKey } from './checkinData';

// Keeps the check-ins in localStorage, keyed by day, so they stay on this
// device only ("only you can see it") and need no sign-in or database.
export function useCheckin() {
  const [entries, setEntries] = useLocalStorage(STORAGE_KEY, {});
  const today = dateKey();

  const todayEntry = entries[today] ?? null;

  const save = useCallback(
    (answers) => {
      setEntries((prev) => ({
        ...prev,
        [today]: {
          sleep: answers.sleep,
          talk: answers.talk,
          read: answers.read,
          savedAt: new Date().toISOString(),
        },
      }));
    },
    [setEntries, today]
  );

  const clear = useCallback(() => setEntries({}), [setEntries]);

  // Newest first; the page only shows the last few.
  const history = useMemo(
    () =>
      Object.entries(entries)
        .map(([day, entry]) => ({ day, ...entry }))
        .sort((a, b) => (a.day < b.day ? 1 : -1)),
    [entries]
  );

  return { today, todayEntry, save, clear, history };
}
