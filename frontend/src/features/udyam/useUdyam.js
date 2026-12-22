import { useTranslation } from 'react-i18next';
export function useUdyam() {
  const { i18n } = useTranslation();
  return { lang: i18n.resolvedLanguage === 'en' ? 'en' : 'mr' };
}
