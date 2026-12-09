import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { WorksSection } from '../features/works/WorksSection';

export default function WorksPage() {
  const { t } = useTranslation('works');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <WorksSection asHeading="h1" />
    </>
  );
}
