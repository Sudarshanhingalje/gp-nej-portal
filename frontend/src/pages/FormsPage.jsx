import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { FormsCenter } from '../features/services/FormsCenter';

export default function FormsPage() {
  const { t } = useTranslation('services');

  return (
    <>
      <PageMeta title={t('formsPageTitle')} />
      <Section>
        <SectionTitle
          title={t('formsHeading')}
          as="h1"
          illustration={{ src: '/images/illustrations/forms.png', alt: '' }}
        />
        <FormsCenter />
      </Section>
    </>
  );
}
