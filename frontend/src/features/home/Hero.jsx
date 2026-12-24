import { useTranslation } from 'react-i18next';
import { PhotoSlider } from './PhotoSlider';
import { StatsRow } from './StatsRow';

export function Hero() {
  const { t } = useTranslation('home');

  return (
    <section aria-label={t('heroTitle')} className="bg-[var(--color-surface)]">
      <PhotoSlider />
      <div className="relative z-10 mx-auto -mt-12 max-w-[1440px] px-3 pb-7 sm:-mt-16 sm:px-6 lg:-mt-20 lg:px-10">
        <StatsRow />
      </div>
    </section>
  );
}