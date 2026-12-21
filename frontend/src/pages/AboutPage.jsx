import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { VillageIdentityTable } from '../features/about/VillageIdentityTable';
import { GeographyTable } from '../features/about/GeographyTable';

export default function AboutPage() {
  const { t } = useTranslation('about');
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <Section>
        <SectionTitle
          title={t('identityHeading')}
          as="h1"
          illustration={{
            src: '/images/village/village-overview.png',
            alt:
              language === 'en'
                ? 'Scenic overview of Mauje Nej-Shivpuri village'
                : 'मौजे नेज-शिवपुरी गावाचे नयनरम्य दृश्य',
            className:
              'h-14 w-auto max-w-[180px] rounded-md object-contain sm:h-16 sm:max-w-[240px] lg:h-20 lg:max-w-[280px]',
          }}
        />
        <div className="space-y-8">
          <VillageIdentityTable />
          <GeographyTable />
        </div>
      </Section>
    </>
  );
}
