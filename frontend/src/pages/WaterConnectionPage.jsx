import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { InfrastructureTable } from '../features/facilities/FacilitiesTables';

export default function WaterConnectionPage() {
  const { t } = useTranslation(['services', 'nav']);

  return (
    <>
      <PageMeta title={t('services:waterConnPageTitle')} />
      <Section>
        <SectionTitle title={t('services:cardWaterConnTitle')} as="h1" />
        <div className="service-detail-layout space-y-6">
          <Card className="service-panel rounded-2xl shadow-sm">
            <CardContent className="space-y-4 p-5 sm:p-7">
              <p className="text-base">{t('services:cardWaterConnDesc')}</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {t('services:waterScheduleNote')}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services/forms"
                  className="inline-flex min-h-[46px] items-center rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  {t('nav:forms')}
                </Link>
                <Link
                  to="/services/complaint"
                  className="inline-flex min-h-[46px] items-center rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-surface-muted)]"
                >
                  {t('nav:complaint')}
                </Link>
              </div>
            </CardContent>
          </Card>
          <InfrastructureTable />
        </div>
      </Section>
    </>
  );
}
