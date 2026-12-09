import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { WorkDetail } from '../features/works/WorkDetail';

export default function WorkDetailPage() {
  const { t } = useTranslation('works');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <Section>
        <WorkDetail />
      </Section>
    </>
  );
}
