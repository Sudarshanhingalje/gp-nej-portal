import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { SectionSkeleton } from '../components/common/Skeleton';

const GramSabhaBook = lazy(() =>
  import('../features/gramSabha/GramSabhaBook').then((m) => ({ default: m.GramSabhaBook }))
);

export default function GramSabhaPage() {
  const { t } = useTranslation('officials');

  return (
    <>
      <PageMeta title={t('gramSabhaPageTitle')} />
      <Section>
        <SectionTitle
          title={t('gramSabhaHeading')}
          as="h1"
          illustration={{ src: '/images/sections/gram-sabha-meeting.png', alt: '' }}
        />
        <Suspense fallback={<SectionSkeleton />}>
          <GramSabhaBook />
        </Suspense>
      </Section>
    </>
  );
}
