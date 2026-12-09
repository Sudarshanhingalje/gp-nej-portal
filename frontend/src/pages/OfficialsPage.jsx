import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { OfficialsSection } from '../features/officials/OfficialsSection';

export default function OfficialsPage() {
  const { t } = useTranslation('officials');

  return (
    <>
      <PageMeta title={t('officialsPageTitle')} />
      <OfficialsSection asHeading="h1" />
    </>
  );
}
