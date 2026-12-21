import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { TemplesSection } from '../features/facilities/TemplesSection';

export default function TemplesPage() {
  const { t } = useTranslation('facilities');

  return (
    <>
      <PageMeta title={t('templesPageTitle')} />
      <Section>
        <SectionTitle
          title={t('templesHeading')}
          as="h1"
          illustration={{ src: '/images/illustrations/temples.png', alt: '' }}
        />
        <TemplesSection />
      </Section>
    </>
  );
}
