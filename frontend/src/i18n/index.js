import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';

const localeModules = import.meta.glob('./locales/*/*.json');

const lazyLocaleBackend = {
  type: 'backend',
  init() {},
  read(language, namespace, callback) {
    const path = `./locales/${language}/${namespace}.json`;
    const loader = localeModules[path];
    if (!loader) {
      if (import.meta.env.DEV) {
        console.warn(`[i18n] Missing locale file: ${path}`);
      }
      callback(null, {});
      return;
    }
    loader()
      .then((mod) => callback(null, mod.default || mod))
      .catch((err) => callback(err, null));
  },
};

export const I18N_NAMESPACES = [
  'common',
  'nav',
  'home',
  'about',
  'census',
  'facilities',
  'officials',
  'notices',
  'services',
  'schemes',
  'works',
  'events',
  'newsMedia',
  'contact',
  'admin',
  'errors',
  'a11y',
  'farmers',
  'gallery',
];

const initialLanguage = useUiStore.getState().language || 'mr';

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage;
}

i18n
  .use(lazyLocaleBackend)
  .use(initReactI18next)
  .init({
    lng: initialLanguage,
    fallbackLng: 'mr',
    supportedLngs: ['mr', 'en'],
    ns: I18N_NAMESPACES,
    defaultNS: 'common',
    fallbackNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng;
  }
});

export default i18n;
