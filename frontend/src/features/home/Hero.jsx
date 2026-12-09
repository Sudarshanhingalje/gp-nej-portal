import { useTranslation } from 'react-i18next';
import { PhotoSlider } from './PhotoSlider';
import { StatsRow } from './StatsRow';

export function Hero() {
  const { t } = useTranslation('home');

  return (
    <section aria-label={t('heroTitle')} className="bg-[var(--color-surface)]">
      <PhotoSlider />

      <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 lg:px-10">
        <StatsRow />
      </div>
    </section>
  );
}
