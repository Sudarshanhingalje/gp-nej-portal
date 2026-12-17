import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { TenureSection } from '../features/officials/TenureSection';

export default function TenurePage() {
  const { t } = useTranslation('nav');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <>
      <PageMeta
        title={
          isEn
            ? 'Sarpanch & Upasarpanch Tenure (1953 onwards) | Gram Panchayat Mauje Nej-Shivpuri'
            : 'सरपंच व उपसरपंच कार्यकाळ (१९५३ ते पुढे) | ग्रामपंचायत मौजे नेज-शिवपुरी'
        }
      />
      <Section>
        <SectionTitle
          title={t('tenure')}
          subtitle={
            isEn
              ? 'Historical tenure records of Sarpanch and Upasarpanch of Gram Panchayat Mauje Nej-Shivpuri (1953 onwards).'
              : 'ग्रामपंचायत मौजे नेज, ता. हातकणंगले, जि. कोल्हापूर येथील १९५३ पासूनच्या सरपंच व उपसरपंचांचा कार्यकाळ.'
          }
          as="h1"
        />
        <TenureSection />
      </Section>
    </>
  );
}
