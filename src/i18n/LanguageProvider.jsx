import { useState, useEffect, useCallback } from 'react';
import { LanguageContext } from './languageContext';
import en from './en';
import zhTW from './zh-TW';
import vi from './vi';
import ko from './ko';
import id from './id';
import th from './th';

const dictionaries = { en, 'zh-TW': zhTW, vi, ko, id, th };
const STORAGE_KEY = 'asep.language';

// Follows a path like "nav.feed" through nested objects.
function lookup(dictionary, key) {
  return key.split('.').reduce((obj, part) => obj?.[part], dictionary);
}

function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved in dictionaries ? saved : 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  // Runs whenever `language` changes: remember it and update <html lang>.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  // t("nav.feed")                          -> UI text from the dictionaries
  // t("finder.showing", { shown: 3 })      -> fills {shown} placeholders in the text
  const t = useCallback(
    (key, params) => {
      const text = lookup(dictionaries[language], key) ?? lookup(en, key) ?? key;
      if (!params) return text;
      return text.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
    },
    [language]
  );

  // localize({ en: "Hi", "zh-TW": "你好" }) -> for bilingual *data* (content items)
  const localize = useCallback(
    (field) => (typeof field === 'string' ? field : field?.[language] ?? field?.en ?? ''),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, localize }}>
      {children}
    </LanguageContext.Provider>
  );
}