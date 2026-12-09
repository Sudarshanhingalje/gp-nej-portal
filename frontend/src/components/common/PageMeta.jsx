import { useEffect } from 'react';

export function PageMeta({ title }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  return null;
}
