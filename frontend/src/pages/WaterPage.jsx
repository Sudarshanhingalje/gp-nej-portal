import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { InfrastructureTable } from '../features/facilities/FacilitiesTables';

export default function WaterPage() {
  const { t } = useTranslation('facilities');

  return (
    <>
      <PageMeta title={t('waterPageTitle')} />
      <Section>
        <SectionTitle title={t('waterHeading')} as="h1" />
        <InfrastructureTable />
      </Section>
    </>
  );
}
