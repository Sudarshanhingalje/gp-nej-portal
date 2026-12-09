import { create } from 'zustand';

const STORAGE_KEYS = {
  lang: 'gpnej_lang',
  fontSize: 'gpnej_font_size',
  contrast: 'gpnej_contrast',
};

const VALID_LANGS = ['mr', 'en', 'hi'];
const VALID_SIZES = ['sm', 'md', 'lg'];

function readStorage(key, allowed, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return allowed.includes(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

// Always default to Marathi ('mr') for first-time visitors (ignore browser language)
const initialLang = readStorage(STORAGE_KEYS.lang, VALID_LANGS, 'mr');
const initialFontSize = readStorage(STORAGE_KEYS.fontSize, VALID_SIZES, 'md');
const initialContrast = readStorage(STORAGE_KEYS.contrast, ['normal', 'high'], 'normal');

export const useUiStore = create((set) => ({
  language: initialLang,
  fontSize: initialFontSize,
  contrast: initialContrast,
  noticeServiceDisabled: false,
  demoAdminUser: null, // Strictly in-memory only; never persisted in localStorage

  setLanguage: (lang) => {
    if (!VALID_LANGS.includes(lang)) return;
    writeStorage(STORAGE_KEYS.lang, lang);
    set({ language: lang });
  },

  setFontSize: (size) => {
    if (!VALID_SIZES.includes(size)) return;
    writeStorage(STORAGE_KEYS.fontSize, size);
    set({ fontSize: size });
  },

  toggleContrast: () =>
    set((state) => {
      const next = state.contrast === 'high' ? 'normal' : 'high';
      writeStorage(STORAGE_KEYS.contrast, next);
      return { contrast: next };
    }),

  toggleNoticeService: () =>
    set((state) => ({ noticeServiceDisabled: !state.noticeServiceDisabled })),

  setDemoAdminUser: (user) => set({ demoAdminUser: user }),
  clearDemoAdminUser: () => set({ demoAdminUser: null }),
}));
