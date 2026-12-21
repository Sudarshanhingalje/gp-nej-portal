import { Calendar, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Skeleton } from '../../components/common/Skeleton';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';
import { useEvents } from './useEvents';

export function EventsSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['events', 'home', 'common', 'errors']);
  const language = useUiStore((s) => s.language);
  const { data: events = [], isLoading, isError } = useEvents();

  return (
    <Section id="events" bg="surface">
      <SectionTitle
        title={t('home:eventsTitle')}
        subtitle={t('events:sampleBanner')}
        as={asHeading}
        to={showViewAll ? '/events' : undefined}
        isSample
        illustration={{ src: '/images/sections/events-tasha.png', alt: '' }}
      />

      {isError ? (
        <p className="text-[var(--color-danger)]">{t('errors:queryError')}</p>
      ) : isLoading ? (
        <Skeleton className="h-32" />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {events.map((evt) => (
            <Card key={evt.id}>
              <CardContent className="flex items-start gap-4">
                <div className="flex shrink-0 flex-col items-center rounded bg-[var(--color-primary)] px-3 py-2 text-center text-white">
                  <Calendar className="mb-1 h-4 w-4 text-[var(--color-focus)]" aria-hidden="true" />
                  <span className="text-xs font-bold">{formatDate(evt.date, language)}</span>
                </div>
                <div className="space-y-1.5">
                  {evt.isSample ? <Badge variant="sample">{t('common:sampleBadge')}</Badge> : null}
                  <h3 className="text-lg font-bold text-[var(--color-primary)]">
                    {localize(evt.title, language)}
                  </h3>
                  <p className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{localize(evt.location, language)}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
