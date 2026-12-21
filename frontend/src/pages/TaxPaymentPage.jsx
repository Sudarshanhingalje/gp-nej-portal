import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { TaxQrSection } from '../features/services/TaxQrSection';

export default function TaxPaymentPage() {
  const { t } = useTranslation('services');

  return (
    <>
      <PageMeta title={t('taxPageTitle')} />
      <Section>
        <SectionTitle
          title={t('qrSectionTitle')}
          as="h1"
          illustration={{ src: '/images/illustrations/tax.png', alt: '' }}
        />
        <TaxQrSection />
      </Section>
    </>
  );
}
