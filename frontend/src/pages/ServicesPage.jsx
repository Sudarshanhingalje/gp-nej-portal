import { ClipboardCheck, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CERTIFICATES_DATA } from '../data/certificates';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { TaxQrSection } from '../features/services/TaxQrSection';

export default function ServicesPage() {
  const { t } = useTranslation(['services', 'nav']);
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('services:pageTitle')} />
      <Section>
        <div className="service-page-intro">
          <span className="service-kicker">{t('services:pageTitle')}</span>
          <SectionTitle title={t('services:heading')} as="h1" />
        </div>

        <div className="service-grid mb-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CERTIFICATES_DATA.map((cert) => (
            <Card key={cert.id} className="service-tile h-full transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
              <CardContent className="flex h-full min-h-52 flex-col items-start gap-3 p-6">
                <div className="service-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {localize(cert.title, language)}
                </h2>
                <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                  {localize(cert.authority, language)}
                </p>
                <Link
                  to={`/services/certificates/${cert.id}`}
                  className="service-action mt-auto inline-flex min-h-11 items-center rounded-xl bg-[var(--color-surface-muted)] px-4 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-primary)] hover:text-white"
                >
                  {t('nav:certificates')} →
                </Link>
              </CardContent>
            </Card>
          ))}
          <Card className="service-tile h-full transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
            <CardContent className="flex h-full min-h-52 flex-col items-start gap-3 p-6">
              <div className="service-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-[var(--color-primary)]">
                {t('services:cardTrackTitle')}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                {t('services:cardTrackDesc')}
              </p>
              <Link
                to="/services/track"
                className="service-action mt-auto inline-flex min-h-11 items-center rounded-xl bg-[var(--color-surface-muted)] px-4 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                {t('nav:track')} →
              </Link>
            </CardContent>
          </Card>
        </div>

        <SectionTitle title={t('services:qrSectionTitle')} />
        <TaxQrSection />
      </Section>
    </>
  );
}
