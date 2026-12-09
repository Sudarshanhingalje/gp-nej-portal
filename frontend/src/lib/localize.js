/**
 * Localizes a multilingual field object ({ mr, en, hi }) to the active language.
 * Falls back to Marathi ('mr') and warns in development when a translation is missing.
 */
export function localize(field, lang = 'mr') {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'object') {
    const val = field[lang];
    if (val !== undefined && val !== null && val !== '') {
      return val;
    }
    if (import.meta.env.DEV && lang !== 'mr') {
      console.warn(`[i18n] Missing "${lang}" translation, falling back to Marathi:`, field);
    }
    return field.mr ?? field.en ?? field.hi ?? '';
  }
  return String(field);
}
