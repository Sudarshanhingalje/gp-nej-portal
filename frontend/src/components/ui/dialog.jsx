import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;

export function DialogContent({ title, description, children, className = '', align = 'center' }) {
  const { t } = useTranslation('common');
  const positionClass =
    align === 'right'
      ? 'fixed top-16 right-4 sm:right-6 lg:right-10 z-50 w-[calc(100%-2rem)] max-w-md'
      : 'fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2';

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60" />
      <DialogPrimitive.Content
        aria-modal="true"
        className={`${positionClass} rounded-md border-2 border-[var(--color-gold)] bg-[var(--color-surface)] p-6 text-[var(--color-text)] shadow-xl ${className}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
          <div>
            <DialogPrimitive.Title className="text-xl font-bold text-[var(--color-primary)]">
              {title}
            </DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className="mt-1 text-sm text-[var(--color-text-muted)]">
                {description}
              </DialogPrimitive.Description>
            ) : null}
          </div>
          <DialogPrimitive.Close
            aria-label={t('close')}
            className="touch-target inline-flex items-center justify-center rounded border border-[var(--color-border)] p-2 text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
