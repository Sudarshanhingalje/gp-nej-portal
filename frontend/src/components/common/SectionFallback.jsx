import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/button';

export function SectionFallback({ onReset }) {
  const { t } = useTranslation(['errors', 'common']);

  return (
    <div
      role="alert"
      className="my-4 flex flex-col items-start gap-3 rounded-md border border-[var(--color-danger)]/40 bg-[var(--color-surface)] p-5 text-[var(--color-text)]"
    >
      <div className="flex items-center gap-2 font-bold text-[var(--color-danger)]">
        <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{t('errors:sectionFallback')}</span>
      </div>
      {onReset ? (
        <Button size="sm" variant="outline" onClick={onReset}>
          {t('common:retry')}
        </Button>
      ) : null}
    </div>
  );
}
