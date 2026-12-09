import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { TrackApplication } from '../features/services/TrackApplication';

export default function TrackPage() {
  const { t } = useTranslation('services');

  return (
    <>
      <PageMeta title={t('trackPageTitle')} />
      <Section>
        <SectionTitle title={t('trackHeading')} as="h1" />
        <TrackApplication />
      </Section>
    </>
  );
}
