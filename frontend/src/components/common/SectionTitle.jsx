import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '../ui/badge';

export function SectionTitle({
  title,
  subtitle,
  to,
  as = 'h2',
  isSample = false,
  light = false,
  illustration,
  secondaryIllustration,
}) {
  const { t } = useTranslation('common');
  const Heading = as;

  return (
    <div className="mb-6 flex items-end justify-between gap-2.5 border-b-2 border-[var(--color-gold)] pb-3 sm:gap-3">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Heading
            className={`text-2xl font-bold md:text-3xl ${
              light ? 'text-white' : 'text-[var(--color-primary)]'
            }`}
          >
            {title}
          </Heading>
          {isSample ? <Badge variant="sample">{t('sampleBadge')}</Badge> : null}
        </div>
        {subtitle ? (
          <p
            className={`mt-1 text-sm md:text-base ${
              light ? 'text-white/85' : 'text-[var(--color-text-muted)]'
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {illustration || secondaryIllustration || to ? (
        <div className="flex shrink-0 flex-wrap items-end justify-end gap-2 sm:gap-3">
          {illustration ? (
            <img
              src={illustration.src}
              alt={illustration.alt ?? ''}
              aria-hidden={illustration.alt ? undefined : true}
              loading="lazy"
              decoding="async"
              className={
                illustration.className ||
                'h-12 w-auto max-w-[104px] rounded object-contain sm:h-16 sm:max-w-[220px] lg:h-20 lg:max-w-[260px]'
              }
            />
          ) : null}
          {secondaryIllustration ? (
            <img
              src={secondaryIllustration.src}
              alt={secondaryIllustration.alt ?? ''}
              aria-hidden={secondaryIllustration.alt ? undefined : true}
              loading="lazy"
              decoding="async"
              className={
                secondaryIllustration.className ||
                'hidden h-12 w-auto max-w-[160px] rounded object-contain sm:block sm:h-16 sm:max-w-[220px] lg:h-20 lg:max-w-[260px]'
              }
            />
          ) : null}
          {to ? (
            <Link
              to={to}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[var(--color-gold)] bg-[var(--color-surface)] px-3 py-1.5 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface-muted)]"
            >
              <span>{t('viewAll')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
