import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { CertificateDetail } from '../features/services/CertificateDetail';

export default function CertificateDetailPage() {
  const { t } = useTranslation('services');

  return (
    <>
      <PageMeta title={t('certDetailPageTitle')} />
      <Section>
        <SectionTitle title={t('cardCertTitle')} as="h1" />
        <CertificateDetail />
      </Section>
    </>
  );
}
