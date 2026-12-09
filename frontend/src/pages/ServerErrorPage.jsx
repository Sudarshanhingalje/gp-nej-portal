import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { Card, CardContent } from '../components/ui/card';

export default function ServerErrorPage() {
  const { t } = useTranslation(['errors', 'common']);

  return (
    <>
      <PageMeta title={t('errors:serverErrorTitle')} />
      <Section>
        <Card className="mx-auto max-w-xl text-center">
          <CardContent className="space-y-4 py-10">
            <AlertTriangle
              className="mx-auto h-12 w-12 text-[var(--color-danger)]"
              aria-hidden="true"
            />
            <div className="text-4xl font-bold text-[var(--color-danger)]">
              {t('errors:serverErrorCode')}
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-primary)]">
              {t('errors:serverErrorHeading')}
            </h1>
            <p className="text-[var(--color-text-muted)]">{t('errors:serverErrorMsg')}</p>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded bg-[var(--color-primary)] px-5 py-2 font-semibold text-white no-underline hover:bg-[var(--color-primary-hover)]"
            >
              {t('common:goHome')}
            </Link>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
