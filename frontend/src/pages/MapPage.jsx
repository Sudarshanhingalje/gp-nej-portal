import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { VillageMap } from '../features/about/VillageMap';

export default function MapPage() {
  const { t } = useTranslation('about');

  return (
    <>
      <PageMeta title={t('mapPageTitle')} />
      <Section>
        <SectionTitle
          title={t('mapHeading')}
          as="h1"
          illustration={{ src: '/images/sections/nej-map-badge.png', alt: '' }}
        />
        <VillageMap />
      </Section>
    </>
  );
}
