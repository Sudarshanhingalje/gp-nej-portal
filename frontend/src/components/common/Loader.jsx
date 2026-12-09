import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function PageLoader({ message }) {
  const { t } = useTranslation('common');

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[240px] flex-col items-center justify-center gap-3 py-12 text-[var(--color-primary)]"
    >
      <Loader2 className="h-10 w-10 animate-spin text-[var(--color-primary)]" aria-hidden="true" />
      <p className="m-0 text-base font-semibold text-[var(--color-text-muted)]">
        {message || t('loadingText')}
      </p>
    </div>
  );
}
