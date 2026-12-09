import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { CensusSection } from '../features/census/CensusSection';

export default function CensusPage() {
  const { t } = useTranslation('census');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <CensusSection asHeading="h1" />
    </>
  );
}
