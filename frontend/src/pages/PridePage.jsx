import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { PrideSection } from '../features/pride/PrideSection';

export default function PridePage() {
  const { t } = useTranslation('gallery');

  return (
    <>
      <PageMeta title={t('pridePageTitle')} />
      <Section>
        <SectionTitle
          title={t('prideHeading')}
          as="h1"
          illustration={{ src: '/images/sections/pride-awards.png', alt: '' }}
        />
        <PrideSection />
      </Section>
    </>
  );
}
