import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { SchoolsTable } from '../features/facilities/SchoolsTable';

export default function SchoolsPage() {
  const { t } = useTranslation('facilities');

  return (
    <>
      <PageMeta title={t('schoolsPageTitle')} />
      <Section>
        <SectionTitle
          title={t('schoolsHeading')}
          as="h1"
          illustration={{ src: '/images/illustrations/schools.png', alt: '' }}
        />
        <SchoolsTable />
      </Section>
    </>
  );
}
