import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { CommitteesSection } from '../features/officials/CommitteesSection';

export default function CommitteesPage() {
  const { t } = useTranslation('officials');

  return (
    <>
      <PageMeta title={t('committeesPageTitle')} />
      <Section>
        <SectionTitle
          title={t('committeesHeading')}
          as="h1"
          illustration={{ src: '/images/sections/gp-meeting.png', alt: '' }}
        />
        <CommitteesSection />
      </Section>
    </>
  );
}
