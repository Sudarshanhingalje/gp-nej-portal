import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { DigitalLibrarySection } from '../features/library/DigitalLibrarySection';

export default function DigitalLibraryPage() {
  const { t } = useTranslation('nav');

  return (
    <>
      <PageMeta title={`${t('library')} | ग्रामपंचायत नेज`} />
      <Section>
        <SectionTitle
          title={t('library')}
          subtitle="शालेय, स्पर्धा परीक्षा, कृषी व ग्रामविकास विषयक उपयुक्त PDF पुस्तके ऑनलाइन वाचा किंवा डाउनलोड करा."
          as="h1"
        />
        <DigitalLibrarySection />
      </Section>
    </>
  );
}
