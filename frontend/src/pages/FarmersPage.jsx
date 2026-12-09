import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { FarmersSection } from '../features/farmers/FarmersSection';

export default function FarmersPage() {
  const { t } = useTranslation('farmers');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <FarmersSection asHeading="h1" />
    </>
  );
}
