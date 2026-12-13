import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as enMod from "./en";
import * as zhTWMod from "./zh-TW";
import * as viMod from "./vi";
import * as idMod from "./id";
import * as koMod from "./ko";
import { EXTRA_UI, DATA_TR } from "./extra";
import { MORE_UI, MORE_DATA } from "./more";

function unwrap(mod, namedKey) {
  if (!mod) return {};
  return mod[namedKey] || mod.default || mod;
}

export const AVAILABLE_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "ko", label: "한국어" },
];

const DICTIONARIES = {
  en: unwrap(enMod, "en"),
  "zh-TW": unwrap(zhTWMod, "zhTW"),
  vi: unwrap(viMod, "vi"),
  id: unwrap(idMod, "id"),
  ko: unwrap(koMod, "ko"),
};

export const LanguageContext = createContext(null);
const STORAGE_KEY = "asep.language";

function resolveKey(obj, path) {
  if (!obj || !path) return undefined;
  let cur = obj;
  for (const part of path.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = cur[part];
  }
  return typeof cur === "string" ? cur : undefined;
}

// dictionary first, then extra.js
function lookup(key, code) {
  const fromDict = resolveKey(DICTIONARIES[code], key);
  if (fromDict !== undefined) return fromDict;
  return EXTRA_UI[key]?.[code] ?? MORE_UI[key]?.[code];
}

export function translate(key, lang, params) {
  let val = lookup(key, lang);
  if (val === undefined && lang !== "en") val = lookup(key, "en");
  if (val === undefined) return key;
  if (params && typeof params === "object") {
    Object.entries(params).forEach(([k, v]) => {
      val = val.replaceAll(`{${k}}`, String(v));
    });
  }
  return val;
}

// Works for {en, 'zh-TW'} data objects AND plain dictionary keys.
export function localize(val, lang = "en") {
  if (!val) return "";
  if (typeof val === "string") return translate(val, lang);
  if (typeof val === "object") {
    if (val[lang]) return val[lang];
    const en = val.en;
    const hit = DATA_TR[lang]?.[en] ?? MORE_DATA[lang]?.[en];
    return hit || en || Object.values(val)[0] || "";
  }
  return String(val);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && DICTIONARIES[saved]) return saved;
    return "en";
  } catch {
    return "en";
  }
});

  const setLang = (next) => {
    if (!DICTIONARIES[next]) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  useEffect(() => {
    try {
      document.documentElement.lang = lang;
    } catch {}
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key, params) => translate(key, lang, params),
      localize: (val) => localize(val, lang),
      languages: AVAILABLE_LANGUAGES,
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLang: () => {},
      t: (key, params) => translate(key, "en", params),
      localize: (val) => localize(val, "en"),
      languages: AVAILABLE_LANGUAGES,
    };
  }
  return ctx;
}

export default LanguageProvider;