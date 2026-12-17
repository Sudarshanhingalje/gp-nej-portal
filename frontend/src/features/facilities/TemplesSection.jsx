import { ExternalLink, MapPin } from 'lucide-react';
import { NEJ_TEMPLES } from '../../data/temples';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

export function TemplesSection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <div className="space-y-6">
      <p className="text-sm text-[var(--color-text-muted)]">
        {isEn
          ? 'Sample directory of major religious places and cultural centres in Nej village.'
          : 'नेज गावातील प्रमुख धार्मिक स्थळे व प्रार्थनास्थळांची नमुना माहिती खालीलप्रमाणे आहे.'}
      </p>

      <div className="space-y-6">
        {NEJ_TEMPLES.map((place, index) => {
          const isEven = index % 2 === 0;
          const name = localize(place.name, language);
          return (
            <Card
              key={place.id}
              className="overflow-hidden border border-[#E2E8F0] bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="grid grid-cols-1 items-center md:grid-cols-12">
                <div className={`md:col-span-5 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                  <img
                    src={place.image}
                    alt={name}
                    width={640}
                    height={420}
                    loading="lazy"
                    className="aspect-[16/10] h-full w-full object-cover md:aspect-[4/3]"
                  />
                </div>

                <CardContent
                  className={`space-y-3 p-5 sm:p-6 md:col-span-7 ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="default">{localize(place.category, language)}</Badge>
                    <span className="text-xs font-semibold text-[#64748B]">
                      {localize(place.deityOrType, language)}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[var(--color-primary)] sm:text-xl">
                    {name}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
                    {localize(place.description, language)}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-3">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-[#475569] sm:text-sm">
                      <MapPin className="h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>
                        {isEn ? 'Map: ' : 'नकाशा: '}
                        {localize(place.plusCode, language)}
                      </span>
                    </p>

                    <a
                      href={place.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#EEF3FA] px-3 py-1.5 text-xs font-semibold text-[#012348] no-underline transition-colors hover:bg-[#DCE6F5]"
                    >
                      <span>{isEn ? 'View on Map' : 'नकाशावर पहा'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
