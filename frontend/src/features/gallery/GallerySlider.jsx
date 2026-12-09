import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

export function GallerySlider({ items = [], aspectClass = 'aspect-[16/9]' }) {
  const { t } = useTranslation('gallery');
  const language = useUiStore((s) => s.language);
  const [index, setIndex] = useState(0);
  const pointerX = useRef(null);

  useEffect(() => {
    setIndex(0);
  }, [items]);

  if (!items.length) return null;

  const safeIndex = index % items.length;
  const current = items[safeIndex];
  const goTo = (next) => setIndex((next + items.length) % items.length);

  const handlePointerDown = (e) => {
    pointerX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerX.current !== null && Math.abs(e.clientX - pointerX.current) > 40) {
      goTo(safeIndex + (e.clientX < pointerX.current ? 1 : -1));
    }
    pointerX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goTo(safeIndex - 1);
    if (e.key === 'ArrowRight') goTo(safeIndex + 1);
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs focus-visible:outline-none"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative touch-pan-y bg-[#0F172A]"
      >
        <img
          src={current.src}
          alt={localize(current.cap, language)}
          draggable={false}
          className={`${aspectClass} w-full object-cover select-none`}
        />
        {items.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label={t('prevPhoto')}
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label={t('nextPhoto')}
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
      >
        <div className="min-w-0">
          <p className="text-sm font-bold text-[var(--color-primary)] sm:text-base">
            {localize(current.cap, language)}
          </p>
          {current.sub ? (
            <p className="text-xs text-[var(--color-text-muted)]">{current.sub}</p>
          ) : null}
        </div>
        <span className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
          {t('photoCounter', {
            current: formatNumber(safeIndex + 1, language),
            total: formatNumber(items.length, language),
          })}
        </span>
      </div>
    </div>
  );
}
