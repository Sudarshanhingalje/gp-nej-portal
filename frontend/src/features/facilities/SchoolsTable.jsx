import { GraduationCap, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { SCHOOLS_DATA } from '../../data/facilities';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';

export function SchoolsTable({ schools = SCHOOLS_DATA }) {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const photos = MEDIA_MANIFEST.facilities.schools;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-[var(--color-primary)]">{t('schoolsHeading')}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {schools.map((school, idx) => {
          const photo = photos[idx % photos.length];
          return (
            <Card key={school.id} className="overflow-hidden border border-[#E2E8F0] bg-white shadow-xs">
              {photo ? (
                <img
                  src={photo.src}
                  alt={localize(school.name, language)}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : null}
              <CardContent className="space-y-2 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0E7490]">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{localize(school.management, language)}</span>
                </div>
                <h4 className="text-base font-extrabold text-[#012348]">
                  {localize(school.name, language)}
                </h4>
                <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" aria-hidden="true" />
                  <span>{isEn ? 'Mauje Nej-Shivpuri' : 'मौजे नेज-शिवपुरी'} • {localize(school.status, language)}</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">{t('schoolsNote')}</p>
    </div>
  );
}
