import { createContext, useContext, useEffect, useState } from 'react';
import en from '../content/en/index.js';
import es from '../content/es/index.js';

// to add another language
// 1. copy src/content/en to src/content/<code> and translate the text in each file
// 2. import it here and add it to the languages object below
// 3. add a button for it in src/components/LanguageSwitch.jsx
// when you change English text, update the matching Spanish file in src/content/es too

const languages = { en, es };
const STORAGE_KEY = 'lang';

// a ?lang=es link opens the site in Spanish (handy for sharing); otherwise use the last choice
function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl && languages[fromUrl]) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && languages[saved]) return saved;
  } catch {
    // storage blocked (private mode etc.) - fall back to English
  }
  return 'en';
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const content = languages[lang] ?? languages.en;

  // keep the page's lang attribute and the saved choice in step, so screen readers
  // pronounce the text correctly and the choice survives a page reload
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, content, available: Object.keys(languages) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useContent() {
  return useContext(LanguageContext);
}
