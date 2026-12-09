import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { ComplaintForm } from '../features/contact/ComplaintForm';

export default function ComplaintPage() {
  const { t } = useTranslation('services');

  return (
    <>
      <PageMeta title={t('complaintPageTitle')} />
      <Section>
        <SectionTitle title={t('complaintHeading')} as="h1" />
        <ComplaintForm />
      </Section>
    </>
  );
}
