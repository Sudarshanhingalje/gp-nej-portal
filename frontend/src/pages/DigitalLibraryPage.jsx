import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { DigitalLibrarySection } from '../features/library/DigitalLibrarySection';

export default function DigitalLibraryPage() {
  const en = useUiStore((state) => state.language) === 'en';
  const title = en ? 'Digital Library' : 'डिजिटल ग्रंथालय';
  return (
    <>
      <PageMeta title={title + ' | ग्रामपंचायत नेज'} />
      <Section>
        <SectionTitle title={title} as="h1"
          subtitle={en ? 'Find, read and download books from the library.'
            : 'ग्रंथालयातील पुस्तके शोधा, वाचा आणि डाउनलोड करा.'} />
        <DigitalLibrarySection />
      </Section>
    </>
  );
}

