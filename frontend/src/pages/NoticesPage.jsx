import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { NoticeBoard } from '../features/notices/NoticeBoard';

export default function NoticesPage() {
  const { t } = useTranslation('notices');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <NoticeBoard asHeading="h1" />
    </>
  );
}
