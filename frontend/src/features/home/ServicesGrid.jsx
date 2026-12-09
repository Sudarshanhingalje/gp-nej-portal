import {
  Droplets,
  FileCheck2,
  FileText,
  Landmark,
  QrCode,
  ScrollText,
  Users2,
  Waves,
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
  { key: 'WaterConn', icon: Waves, to: '/services/water-connection' },
  { key: 'Forms', icon: FileText, to: '/services/forms' },
  { key: 'GramSabha', icon: Users2, to: '/gram-sabha' },
  { key: 'Water', icon: Droplets, to: '/facilities/water' },
  { key: 'OtherCert', icon: Landmark, to: '/services/certificates/other' },
];

export function ServicesGrid() {
  const { t } = useTranslation(['services', 'home']);

  return (
    <Section id="services" bg="surface">
      <SectionTitle title={t('home:servicesTitle')} to="/services" />
      <div className="service-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SERVICE_CARDS.map(({ key, icon, to }) => {
          const Icon = icon;
          return (
            <Link key={key} to={to} className="group block no-underline">
              <Card className="service-tile h-full transition-colors group-hover:-translate-y-1 group-hover:border-[var(--color-gold)] group-hover:shadow-md">
                <CardContent className="flex h-full min-h-48 flex-col items-start gap-4 p-5 sm:p-6">
                  <div className="service-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-primary)]">
                      {t(`services:card${key}Title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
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
