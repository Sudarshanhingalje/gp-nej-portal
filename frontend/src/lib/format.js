const LOCALE_MAP = {
  mr: 'mr-IN-u-nu-deva',
  hi: 'hi-IN-u-nu-deva',
  en: 'en-IN',
};

const DATE_LOCALE_MAP = {
  mr: 'mr-IN-u-nu-deva',
  hi: 'hi-IN-u-nu-deva',
  en: 'en-IN',
};

export function formatNumber(value, lang = 'mr', options = {}) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '';
  }
  const locale = LOCALE_MAP[lang] || LOCALE_MAP.mr;
  return new Intl.NumberFormat(locale, options).format(Number(value));
}

export function formatPercent(value, lang = 'mr', decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '';
  }
  const locale = LOCALE_MAP[lang] || LOCALE_MAP.mr;
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

export function formatDate(dateString, lang = 'mr') {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  const locale = DATE_LOCALE_MAP[lang] || DATE_LOCALE_MAP.mr;
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
