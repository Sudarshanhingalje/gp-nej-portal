import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HERO_SLIDES } from '../../data/media';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';

export function PhotoSlider() {
  const { t } = useTranslation(['home', 'common']);
  const language = useUiStore((s) => s.language);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) prevSlide();
      else nextSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-[#012348]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label={t('home:heroTitle')}
    >
      <div
        className="flex"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: 'transform 800ms ease-in-out',
        }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.id} className="relative w-full shrink-0">
            <img
              src={slide.src}
              alt={localize(slide.alt, language)}
              width={slide.width}
              height={slide.height}
              loading={idx === 0 ? 'eager' : 'lazy'}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/slide-village-gate.jpg';
              }}
              className="h-[260px] w-full object-cover object-center sm:h-[360px] lg:h-[440px]"
            />
            {idx === 0 ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/45"
              />
            ) : null}
            {slide.topLabel ? (
              <div className="absolute top-3 left-4 rounded-full bg-[#065F46]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-md sm:text-sm">
                {localize(slide.topLabel, language)}
              </div>
            ) : slide.isSample ? (
              <div className="absolute top-3 left-4">
                <Badge variant="sample">{t('common:sampleImageBadge')}</Badge>
              </div>
            ) : null}

            {idx === 0 ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-16 pb-9 text-left sm:px-8 lg:px-12">
                <div className="mx-auto max-w-[1440px]">
                  <h1 className="max-w-3xl text-xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-[34px]">
                    {t('home:heroTitle')}
                  </h1>
                  <p className="mt-1.5 max-w-2xl text-xs leading-relaxed font-medium text-white/95 drop-shadow-sm sm:text-sm lg:text-base">
                    {t('home:heroSubtitle')}
                  </p>
                </div>
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-8 pb-8 text-xs text-white sm:px-8 sm:text-sm">
                {localize(slide.caption, language)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Top-right slide counter pill like reference screenshot */}
      <div className="absolute top-3 right-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">
        {formatNumber(index + 1, language)} / {formatNumber(HERO_SLIDES.length, language)}
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label={t('home:prevSlide')}
        className="touch-target absolute top-1/2 left-3 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/75 p-2 text-[#111827] shadow-md hover:bg-white"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label={t('home:nextSlide')}
        className="touch-target absolute top-1/2 right-3 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/75 p-2 text-[#111827] shadow-md hover:bg-white"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Center bottom pill dots matching reference screenshot */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={t('home:slideDot', { num: idx + 1 })}
            aria-current={idx === index}
            className={`h-2.5 cursor-pointer rounded-full transition-all ${
              idx === index ? 'w-7 bg-white' : 'w-2.5 bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
