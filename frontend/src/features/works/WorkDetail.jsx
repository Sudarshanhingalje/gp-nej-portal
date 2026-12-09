import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

export function WorkDetail() {
  const { id } = useParams();
  const { t } = useTranslation(['works', 'common']);
  const language = useUiStore((s) => s.language);
  const works = usePortalStore((s) => s.works);

  const work = works.find((w) => w.id === id) || works[0];

  return (
    <Card className="border-t-4 border-t-[var(--color-gold)]">
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="sample">{t('common:sampleBadge')}</Badge>
          <Badge variant={work.progress === 100 ? 'success' : 'primary'}>
            {localize(work.status, language)}
          </Badge>
        </div>

        <h1 className="text-2xl font-bold text-[var(--color-primary)]">
          {localize(work.title, language)}
        </h1>

        <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('works:wardLabel')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(work.ward, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('works:schemeLabel')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(work.schemeName, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('works:budgetLabel')}</dt>
            <dd className="m-0 mt-1 text-sm">{localize(work.budget, language)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[var(--color-primary)]">{t('works:timelineLabel')}</dt>
            <dd className="m-0 mt-1 text-sm">
              {formatDate(work.startDate, language)} — {formatDate(work.endDate, language)}
            </dd>
          </div>
        </dl>

        <Link
          to="/works"
          className="inline-flex min-h-[44px] items-center rounded border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)] no-underline"
        >
          {t('common:back')}
        </Link>
      </CardContent>
    </Card>
  );
}
