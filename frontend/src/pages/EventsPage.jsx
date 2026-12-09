import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { EventsSection } from '../features/events/EventsSection';

export default function EventsPage() {
  const { t } = useTranslation('events');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <EventsSection asHeading="h1" />
    </>
  );
}
