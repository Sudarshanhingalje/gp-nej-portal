import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/media';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';

export function PhotoSlider() {
  const { t } = useTranslation(['home', 'common']);
  const language = useUiStore((s) => s.language);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    let timer;
    const start = () => { if (!document.hidden) timer = window.setInterval(() => setIndex((n) => (n + 1) % HERO_SLIDES.length), 6500); };
    const stop = () => { window.clearInterval(timer); timer = undefined; };
    const onVisibility = () => { stop(); start(); };
    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => { stop(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  const changeSlide = (step) => setIndex((n) => (n + step + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleTouchStart = (event) => { touchStartX.current = event.touches[0]?.clientX ?? null; };
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(distance) > 45) changeSlide(distance > 0 ? -1 : 1);
    touchStartX.current = null;
  };

  return (
    <section className="relative isolate h-[420px] overflow-hidden bg-[#0d1730] sm:h-[520px] lg:h-[calc(100vh-40px)] lg:min-h-[740px]" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} role="region" aria-roledescription="carousel" aria-label={t('home:heroTitle')}>
      {HERO_SLIDES.map((slide, idx) => (
        <div key={slide.id} className={idx === index ? 'absolute inset-0 opacity-100 transition-opacity duration-1000 motion-reduce:transition-none' : 'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-1000 motion-reduce:transition-none'} aria-hidden={idx !== index} inert={idx !== index}>
          <img src={idx === index || idx === (index + 1) % HERO_SLIDES.length ? slide.src : undefined} alt={localize(slide.alt, language)} width={slide.width} height={slide.height} loading={idx === 0 ? 'eager' : 'lazy'} fetchPriority={idx === 0 ? 'high' : 'auto'} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/images/slide-village-gate.jpg'; }} className={idx === index ? 'h-full w-full scale-105 object-cover object-center transition-transform duration-[7000ms] ease-out motion-reduce:transform-none motion-reduce:transition-none' : 'h-full w-full scale-100 object-cover object-center'} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1730]/80 via-[#0d1730]/35 to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1730]/90 via-[#0d1730]/15 to-[#0d1730]/10" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-9 sm:pb-32 lg:px-12 lg:pb-44">
            {slide.topLabel && localize(slide.topLabel, language) !== localize(slide.caption, language) && <span className="mb-2.5 inline-flex rounded-full bg-[#1f7a4d] px-3.5 py-1 text-xs font-bold text-white shadow-lg sm:mb-3 sm:px-4 sm:py-1.5 sm:text-sm">{localize(slide.topLabel, language)}</span>}
            {slide.isSample && !slide.topLabel && <Badge variant="sample">{t('common:sampleImageBadge')}</Badge>}
            {idx === 0 ? (
              <>
                <h1 className="max-w-3xl text-xl leading-snug font-extrabold tracking-tight text-white drop-shadow-lg sm:text-4xl lg:text-6xl">{t('home:heroHeadline')}</h1>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed font-medium text-white/95 drop-shadow sm:mt-3 sm:text-base lg:text-lg">{t('home:heroSubtitle')}</p>
                <div className="pointer-events-auto mt-3.5 flex flex-wrap gap-2.5 sm:mt-5 sm:gap-3">
                  <Link to="/services/tax" className="inline-flex min-h-10 items-center rounded-xl bg-[#e8730c] px-4 py-2 text-xs font-bold text-white no-underline shadow-lg transition-colors hover:bg-[#cf6405] sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm">{t('home:heroActionServices')}</Link>
                  <Link to="/schemes" className="inline-flex min-h-10 items-center rounded-xl border border-white/75 bg-white/15 px-4 py-2 text-xs font-bold text-white no-underline backdrop-blur-sm transition-colors hover:bg-white hover:text-[#14213d] sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm">{t('home:heroActionSchemes')}</Link>
                </div>
              </>
            ) : <h2 className="max-w-3xl text-xl leading-snug font-extrabold tracking-tight text-white drop-shadow-lg sm:text-4xl lg:text-6xl">{localize(slide.caption, language)}</h2>}
          </div>
        </div>
      ))}
      <div className="absolute bottom-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 sm:bottom-20 lg:bottom-24" role="group" aria-label={t('home:slideDotGroup')}>
        {HERO_SLIDES.map((slide, idx) => <button key={slide.id} type="button" onClick={() => setIndex(idx)} aria-label={t('home:slideDot', { num: idx + 1 })} aria-current={idx === index ? 'true' : undefined} className={idx === index ? 'h-2.5 w-8 rounded-full bg-[#e8730c] ring-2 ring-white/80 transition-all' : 'h-2.5 w-2.5 rounded-full bg-white/70 ring-1 ring-white/70 transition-all hover:bg-white'} />)}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full sm:h-28 lg:h-40"
      >
        <path
          d="M 0,55 C 120,135 320,148 720,148 C 1120,148 1320,135 1440,55 L 1440,160 L 0,160 Z"
          fill="var(--color-surface)"
        />
      </svg>
    </section>
  );
}