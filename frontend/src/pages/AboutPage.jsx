import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { VillageIdentityTable } from '../features/about/VillageIdentityTable';
import { GeographyTable } from '../features/about/GeographyTable';

export default function AboutPage() {
  const { t } = useTranslation('about');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <Section>
        <SectionTitle title={t('identityHeading')} as="h1" />
        <div className="space-y-8">
          <VillageIdentityTable />
          <GeographyTable />
        </div>
      </Section>
    </>
  );
}
