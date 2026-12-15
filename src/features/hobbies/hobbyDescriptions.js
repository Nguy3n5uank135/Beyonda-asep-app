// Hobby descriptions for the Hobby Finder.
// Text lives in ./descriptions/<lang>.txt, one hobby per line:
//   Hobby name: description
// The name must match uncommonHobbies.js exactly. Lines with no ": "
// (like category headers) are ignored. A missing translation falls back to English.
import { ALL_HOBBIES } from './uncommonHobbies';
import enRaw from './descriptions/en.txt?raw';
import zhTWRaw from './descriptions/zh-TW.txt?raw';
import viRaw from './descriptions/vi.txt?raw';
import idRaw from './descriptions/id.txt?raw';
import koRaw from './descriptions/ko.txt?raw';
import thRaw from './descriptions/th.txt?raw';

function parse(raw) {
  const map = {};
  for (const line of raw.split(/\r?\n/)) {
    const i = line.indexOf(': ');
    if (i === -1) continue;
    const name = line.slice(0, i).trim();
    const text = line.slice(i + 2).trim();
    if (name && text) map[name] = text;
  }
  return map;
}

const TEXT = {
  en: parse(enRaw),
  'zh-TW': parse(zhTWRaw),
  vi: parse(viRaw),
  id: parse(idRaw),
  ko: parse(koRaw),
  th: parse(thRaw),
};

// Returns { en, 'zh-TW', vi, id, ko, th } or null if there is no English description.
// Any missing translation is filled with the English text, so nothing is ever blank.
export function getHobbyDescription(name) {
  const en = TEXT.en[name];
  if (!en) return null;
  return {
    en,
    'zh-TW': TEXT['zh-TW'][name] ?? en,
    vi: TEXT.vi[name] ?? en,
    id: TEXT.id[name] ?? en,
    ko: TEXT.ko[name] ?? en,
    th: TEXT.th[name] ?? en,
  };
}

// Dev-only check: shows progress and catches name typos.
if (import.meta.env.DEV) {
  const names = new Set(ALL_HOBBIES.map((hobby) => hobby.name));
  for (const [lang, map] of Object.entries(TEXT)) {
    const unknown = Object.keys(map).filter((key) => !names.has(key));
    if (unknown.length) console.warn(`[hobbyDescriptions:${lang}] names that match no hobby:`, unknown);
  }
  const missingEn = ALL_HOBBIES.filter((hobby) => !TEXT.en[hobby.name]).map((hobby) => hobby.name);
  if (missingEn.length) console.warn('[hobbyDescriptions] no English description for:', missingEn);
  const counts = Object.entries(TEXT).map(([lang, map]) => `${lang}: ${Object.keys(map).length}`);
  console.info(`[hobbyDescriptions] ${counts.join(' | ')} of ${ALL_HOBBIES.length}`);
}