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
}) {
  const { t } = useTranslation('common');
  const Heading = as;

  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[var(--color-gold)] pb-3">
      <div>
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
      {to ? (
        <Link
          to={to}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[var(--color-gold)] px-3 py-1.5 text-sm font-semibold text-[var(--color-primary)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)]"
        >
          <span>{t('viewAll')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
