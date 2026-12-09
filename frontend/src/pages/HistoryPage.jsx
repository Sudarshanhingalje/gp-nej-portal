import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { HistorySection } from '../features/history/HistorySection';

export default function HistoryPage() {
  const { t } = useTranslation('about');

  return (
    <>
      <PageMeta title={t('historyPageTitle')} />
      <HistorySection asHeading="h1" />
    </>
  );
}
