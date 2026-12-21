import { HeartPulse, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { HEALTH_FACILITIES_DATA, INFRASTRUCTURE_DATA } from '../../data/facilities';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/table';
import { FacilityGalleryStrip } from './FacilityGalleryStrip';

export function FacilityRecordTable({ title, rows }) {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-[var(--color-primary)]">{title}</h3>
      <Table>
        <TableHead>
          <TableHeaderCell>{t('facilityLabel')}</TableHeaderCell>
          <TableHeaderCell>{t('recordLabel')}</TableHeaderCell>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-semibold">{localize(row.item, language)}</TableCell>
              <TableCell>{localize(row.record, language)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function HealthTable() {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);
  const photos = MEDIA_MANIFEST.facilities.health;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-[var(--color-primary)]">{t('healthHeading')}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {HEALTH_FACILITIES_DATA.map((row, idx) => {
          const photo = photos[idx % photos.length];
          return (
            <Card key={row.id} className="overflow-hidden border border-[#E2E8F0] bg-white shadow-xs">
              {photo ? (
                <img
                  src={photo.src}
                  alt={localize(row.item, language)}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : null}
              <CardContent className="space-y-2 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#DC2626]">
                  <HeartPulse className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{localize(row.item, language)}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#334155]">{localize(row.record, language)}</p>
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                  <span>{language === 'en' ? 'Mauje Nej-Shivpuri' : 'मौजे नेज-शिवपुरी'}</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function InfrastructureTable() {
  const { t } = useTranslation('facilities');
  return (
    <>
      <FacilityRecordTable title={t('waterHeading')} rows={INFRASTRUCTURE_DATA} />
      <FacilityGalleryStrip items={MEDIA_MANIFEST.facilities.water} />
    </>
  );
}
