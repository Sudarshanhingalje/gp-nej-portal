import {
  Droplets,
  FileCheck2,
  FileText,
  Landmark,
  QrCode,
  ScrollText,
  Users2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card, CardContent } from '../../components/ui/card';

const SERVICE_CARDS = [
  { key: 'Cert', icon: FileCheck2, to: '/services/certificates/birth' },
  { key: 'Res', icon: ScrollText, to: '/services/certificates/residence' },
  { key: 'Tax', icon: QrCode, to: '/services/tax' },
  { key: 'Forms', icon: FileText, to: '/services/forms' },
  { key: 'GramSabha', icon: Users2, to: '/gram-sabha' },
  { key: 'Water', icon: Droplets, to: '/facilities/water' },
  { key: 'OtherCert', icon: Landmark, to: '/services/certificates/other' },
];

export function ServicesGrid() {
  const { t } = useTranslation(['services', 'home']);

  return (
    <Section id="services" bg="surface">
      <SectionTitle
        title={t('home:servicesTitle')}
        to="/services"
        illustration={{
          src: '/images/sections/civic-responsibility.png',
          alt: '',
          className:
            'h-14 w-auto max-w-[160px] rounded object-contain sm:h-16 sm:max-w-[210px] lg:h-20 lg:max-w-[240px]',
        }}
        secondaryIllustration={{
          src: '/images/sections/village-entrance.png',
          alt: '',
          className:
            'hidden h-14 w-auto max-w-[160px] rounded object-contain sm:block sm:h-16 sm:max-w-[200px] lg:h-20 lg:max-w-[230px]',
        }}
      />
      <div className="service-grid grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {SERVICE_CARDS.map(({ key, icon, to }) => {
          const Icon = icon;
          return (
            <Link key={key} to={to} className="group block no-underline">
              <Card className="service-tile h-full transition-colors group-hover:-translate-y-1 group-hover:border-[var(--color-gold)] group-hover:shadow-md">
                <CardContent className="flex h-full min-h-36 flex-col items-start gap-2.5 p-3.5 sm:min-h-48 sm:gap-4 sm:p-6">
                  <div className="service-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-snug text-[var(--color-primary)] sm:text-lg">
                      {t(`services:card${key}Title`)}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--color-text-muted)] sm:mt-2 sm:line-clamp-none sm:text-sm">
                      {t(`services:card${key}Desc`)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
