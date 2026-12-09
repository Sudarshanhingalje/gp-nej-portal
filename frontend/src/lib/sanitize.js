import DOMPurify from 'dompurify';

export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml) return '';
  return DOMPurify.sanitize(String(dirtyHtml), {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: [],
  });
}

export function sanitizeText(value) {
  if (value == null) return '';
  return String(value).replace(/[<>]/g, '').trim();
}
