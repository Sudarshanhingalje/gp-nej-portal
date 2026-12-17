import { Clock, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { EmergencyNumbers } from '../features/contact/EmergencyNumbers';
import { VillageDirectory } from '../features/contact/VillageDirectory';

export default function ContactPage() {
  const { t } = useTranslation(['contact', 'common']);

  return (
    <>
      <PageMeta title={t('contact:pageTitle')} />
      <Section>
        <SectionTitle title={t('contact:heading')} as="h1" />
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardContent className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {t('common:addressTitle')}
                </h2>
                <p className="mt-1">{t('common:gpName')}</p>
                <p className="text-sm text-[var(--color-text-muted)]">{t('common:gpAddress')}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {t('contact:officeHoursTitle')}
                </h2>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  {t('contact:officeHours')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <VillageDirectory />
      </Section>
      <EmergencyNumbers />
    </>
  );
}
