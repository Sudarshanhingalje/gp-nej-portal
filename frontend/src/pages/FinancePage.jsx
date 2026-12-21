import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { FinanceSection } from '../features/finance/FinanceSection';

export default function FinancePage() {
  const { t } = useTranslation('nav');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <>
      <PageMeta
        title={
          isEn
            ? 'Financial Transparency | Gram Panchayat Mauje Nej-Shivpuri'
            : 'आर्थिक पारदर्शकता | ग्रामपंचायत मौजे नेज-शिवपुरी'
        }
      />
      <Section>
        <SectionTitle
          title={t('finance')}
          subtitle={
            isEn
              ? 'Quarterly & annual grants, 15th Finance Commission, GP own fund, audit reports, and works expenditure.'
              : 'वार्षिक अंदाजपत्रक, जमा-खर्च, १५ वा वित्त आयोग, ग्रामपंचायत स्वनिधी, लेखापरीक्षण अहवाल व विकासकामे खर्च.'
          }
          as="h1"
          illustration={{ src: '/images/illustrations/finance.png', alt: '' }}
        />
        <FinanceSection />
      </Section>
    </>
  );
}
