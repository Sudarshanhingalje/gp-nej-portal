import { Baby, FileCheck2, FileText, HeartHandshake, Home, IndianRupee, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CERTIFICATES_DATA } from '../data/certificates';
import { formatNumber } from '../lib/format';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

const CERT_ICONS = {
  birth: Baby,
  death: FileText,
  marriage: HeartHandshake,
  residence: Home,
  income: IndianRupee,
};

export default function ServicesPage() {
  const { t } = useTranslation(['services', 'nav']);
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('services:pageTitle')} />
      <Section>
        <div className="service-page-intro">
          <span className="service-kicker">{t('services:pageTitle')}</span>
          <SectionTitle
            title={t('services:heading')}
            as="h1"
            illustration={{
              src: '/images/sections/civic-responsibility.png',
              alt: '',
              className:
                'h-14 w-auto max-w-[180px] rounded object-contain sm:h-20 sm:max-w-[240px] lg:h-24 lg:max-w-[280px]',
            }}
            secondaryIllustration={{
              src: '/images/sections/village-entrance.png',
              alt: '',
              className:
                'hidden h-14 w-auto max-w-[180px] rounded object-contain sm:block sm:h-20 sm:max-w-[240px] lg:h-24 lg:max-w-[280px]',
            }}
          />
        </div>

        <div className="service-grid mb-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CERTIFICATES_DATA.map((cert) => {
            const CertIcon = CERT_ICONS[cert.id] || FileCheck2;
            const docCount = cert.documents?.length || 4;
            return (
              <Card key={cert.id} className="service-tile h-full transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
                <CardContent className="flex h-full min-h-52 flex-col items-start gap-3 p-6">
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="service-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                      <CertIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <Badge variant="neutral">
                      {language === 'en'
                        ? `${docCount} Documents`
                        : `${formatNumber(docCount, language)} कागदपत्रे`}
                    </Badge>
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
            );
          })}
          <Card className="service-tile h-full transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
            <CardContent className="flex h-full min-h-52 flex-col items-start gap-3 p-6">
              <div className="service-icon flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                <Scale className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-[var(--color-primary)]">
                {t('nav:rti')}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                {language === 'en'
                  ? 'Right to Information Act, 2005 — PIO details, ₹10 fee rules, and online application portal.'
                  : 'माहिती अधिकार अधिनियम २००५ — जनमाहिती अधिकारी तपशील, ₹१० शुल्क व ऑनलाइन अर्ज मार्गदर्शन.'}
              </p>
              <Link
                to="/services/rti"
                className="service-action mt-auto inline-flex min-h-11 items-center rounded-xl bg-[var(--color-surface-muted)] px-4 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                {t('nav:rti')} →
              </Link>
            </CardContent>
          </Card>
        </div>

      </Section>
    </>
  );
}
