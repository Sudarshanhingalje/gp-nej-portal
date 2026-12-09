import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function EmptyState({ message, className = '' }) {
  const { t } = useTranslation('common');

  return (
    <div
      className={`flex items-center gap-3 rounded-md border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-[var(--color-text-muted)] ${className}`}
    >
      <Info className="h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
      <p className="m-0 text-base">{message || t('compilingInfo')}</p>
    </div>
  );
}
