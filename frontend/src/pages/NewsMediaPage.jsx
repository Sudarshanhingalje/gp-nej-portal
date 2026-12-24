import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { NewsMediaSection } from '../features/newsMedia/NewsMediaSection';

export default function NewsMediaPage() {
  const { t } = useTranslation('newsMedia');
  return (
    <>
      <PageMeta title={t('pageTitle')} description={t('pageDescription')} />
      <NewsMediaSection />
    </>
  );
}