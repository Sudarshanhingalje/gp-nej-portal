import { useState } from 'react';
import { ExternalLink, Maximize2, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { VILLAGE_INFO } from '../../data/village';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent } from '../../components/ui/dialog';

export function VillageMap({ compact = false }) {
  const { t } = useTranslation('about');
  const [expanded, setExpanded] = useState(false);
  const { lat, lng } = VILLAGE_INFO.coordinates;
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  const externalUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="flex h-full flex-col justify-between space-y-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)]">
          <MapPin className="h-4 w-4 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
          <span>{t('mapCoordsNote')}</span>
        </div>
        <Button size="sm" variant="outline" onClick={() => setExpanded(true)}>
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('fullscreenMap')}</span>
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-[#E2E8F0] bg-slate-900">
        <iframe
          title={t('mapHeading')}
          src={embedUrl}
          loading="lazy"
          className={`${compact ? 'h-[235px]' : 'h-[340px]'} w-full border-0 brightness-[0.8] contrast-[1.1]`}
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-slate-950/15"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15, 23, 42, 0.42) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.42) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] underline hover:text-[var(--color-gold)] sm:text-sm"
      >
        <span>{t('openExternalMap')}</span>
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>

      <Dialog open={expanded} onOpenChange={setExpanded}>
        <DialogContent title={t('mapHeading')} className="max-w-4xl">
          <iframe
            title={`${t('mapHeading')} - Full`}
            src={embedUrl}
            className="h-[65vh] w-full rounded border border-[var(--color-border)]"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
