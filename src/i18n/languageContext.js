import { createContext } from 'react';

// The "channel" that carries { language, setLanguage, t, localize }.
export const LanguageContext = createContext(null);