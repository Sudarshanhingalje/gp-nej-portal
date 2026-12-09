import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { SchemesSection } from '../features/schemes/SchemesSection';

export default function SchemesPage() {
  const { t } = useTranslation('schemes');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <SchemesSection asHeading="h1" />
    </>
  );
}
