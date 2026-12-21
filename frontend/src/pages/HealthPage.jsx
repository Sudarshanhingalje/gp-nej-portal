import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { HealthServicePath } from '../features/facilities/HealthServicePath';

export default function HealthPage() {
  const { t } = useTranslation('facilities');

  return (
    <>
      <PageMeta title={t('healthPageTitle')} />
      <Section>
        <SectionTitle
          title={t('healthHeading')}
          as="h1"
          illustration={{ src: '/images/sections/health-checkup.png', alt: '' }}
        />
        <HealthServicePath />
      </Section>
    </>
  );
}
