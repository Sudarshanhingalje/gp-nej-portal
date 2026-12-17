import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

export function SchemeDetail() {
  const { id } = useParams();
  const { t } = useTranslation(['schemes', 'common']);
  const language = useUiStore((s) => s.language);

  const scheme = SCHEMES_DETAIL_DATA.find((s) => s.id === id) || SCHEMES_DETAIL_DATA[0];

  return (
    <Card className="border-t-4 border-t-[var(--color-gold)]">
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={scheme.status === 'reference' ? 'neutral' : 'success'}>{t(scheme.status === 'reference' ? 'schemes:statusReference' : 'schemes:statusActive')}</Badge>
          <span className="text-xs text-[var(--color-text-muted)]">
            {t('schemes:updatedAt')}: {formatDate(scheme.updatedAt, language)}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-[var(--color-primary)]">
          {localize(scheme.name, language)}
        </h1>
        <p className="text-base text-[var(--color-text)]">{localize(scheme.summary, language)}</p>

        <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('schemes:dept')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(scheme.dept, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('schemes:eligibility')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(scheme.eligibility, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('schemes:benefits')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(scheme.benefits, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('schemes:docs')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(scheme.docs, language)}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('schemes:process')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(scheme.process, language) || t('schemes:processVerify')}</dd>
          </div>
        </dl>

        <p className="rounded bg-[var(--color-surface-muted)] px-3 py-2 text-xs text-[var(--color-text-muted)]">
          {t('schemes:privacyNote')}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={scheme.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white no-underline"
          >
            <span>{t('schemes:officialLink')}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            to="/schemes"
            className="inline-flex min-h-[44px] items-center rounded border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] no-underline"
          >
            {t('common:back')}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}


