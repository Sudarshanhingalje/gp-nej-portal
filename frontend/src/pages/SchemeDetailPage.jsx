import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SchemeDetail } from '../features/schemes/SchemeDetail';

export default function SchemeDetailPage() {
  const { t } = useTranslation('schemes');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <Section>
        <SchemeDetail />
      </Section>
    </>
  );
}
