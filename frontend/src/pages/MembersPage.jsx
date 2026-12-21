import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { WardMapSection } from '../features/officials/WardMapSection';

export default function MembersPage() {
  const { t } = useTranslation('officials');

  return (
    <>
      <PageMeta title={t('membersPageTitle')} />
      <Section>
        <SectionTitle
          title={t('wardsHeading')}
          as="h1"
          illustration={{ src: '/images/sections/villagers-group.png', alt: '' }}
        />
        <WardMapSection />
      </Section>
    </>
  );
}
