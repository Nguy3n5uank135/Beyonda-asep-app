import { useState, useEffect } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { searchAll } from '../../providers';

// A custom hook: a function that uses other hooks, so a component
// can reuse "search + loading + error" logic with one line.
export function useExploreSearch(query) {
  const { language } = useLanguage();

  // Identifies "this exact search". It changes if the text OR language changes.
  const key = `${language}|${query}`;

  // The latest finished result, tagged with the search it belongs to.
  const [result, setResult] = useState({ key: null, items: [], failed: false });

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    searchAll(query, language, controller.signal)
      .then((items) => setResult({ key, items, failed: false }))
      .catch((error) => {
        if (error.name === 'AbortError') return; // we cancelled it on purpose
        setResult({ key, items: [], failed: true });
      });

    // Cleanup: runs before the next search starts. Cancels the old request.
    return () => controller.abort();
  }, [key, query, language]);

  // Derived, not stored:
  let status;
  if (!query) status = 'idle';
  else if (result.key !== key) status = 'loading'; // stored result is for an older search
  else status = result.failed ? 'error' : 'success';

  return { status, items: status === 'success' ? result.items : [] };
}