import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, X } from 'lucide-react';
import { NEJ_TEMPLES } from '../../data/temples';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';

const DESKTOP_NODES = [
  { x: 12, y: 14 }, { x: 37, y: 11 }, { x: 63, y: 15 }, { x: 88, y: 12 },
  { x: 87, y: 38 }, { x: 63, y: 35 }, { x: 37, y: 39 }, { x: 13, y: 36 },
  { x: 13, y: 63 }, { x: 37, y: 60 }, { x: 63, y: 64 }, { x: 87, y: 61 },
  { x: 68, y: 88 }, { x: 30, y: 86 },
];

const DESKTOP_PATH =
  'M 40 105 C 85 105, 95 102, 120 101 ' +
  'C 210 120, 270 65, 370 79 ' +
  'C 470 95, 530 128, 630 108 ' +
  'C 730 88, 790 72, 880 86 ' +
  'C 965 102, 970 250, 870 274 ' +
  'C 775 292, 725 235, 630 252 ' +
  'C 535 268, 470 302, 370 281 ' +
  'C 270 262, 215 242, 130 259 ' +
  'C 45 276, 40 425, 130 454 ' +
  'C 225 478, 275 415, 370 432 ' +
  'C 465 449, 535 485, 630 461 ' +
  'C 725 438, 785 422, 870 439 ' +
  'C 955 462, 920 620, 680 634 ' +
  'C 520 644, 440 598, 300 619 ' +
  'C 220 630, 175 628, 120 622';

function getPinTheme(place) {
  if (place.id === 'mahadev-mandir-sangavi') return { fill: '#0284C7', dot: '#075985' };
  if (place.id === 'biroba-mandir-nej') return { fill: '#EAB308', dot: '#854D0E' };
  if (place.id === 'shantinath-jain') return { fill: '#D97706', dot: '#78350F' };
  if (place.id === 'nej-church') return { fill: '#0D9488', dot: '#134E4A' };
  if (['masjid-panjatan', 'peer-dargah', 'dargah-nej'].includes(place.id)) {
    return { fill: '#16A34A', dot: '#14532D' };
  }
  return { fill: '#EA580C', dot: '#9A3412' };
}

function FilledPin({ theme, selected }) {
  return (
    <span className="relative flex flex-col items-center">
      <svg
        viewBox="0 0 40 54"
        className="h-10 w-8 drop-shadow-[0_3px_5px_rgba(15,23,42,0.28)] transition-transform duration-200 group-hover:scale-110 sm:h-12 sm:w-9"
        aria-hidden="true"
      >
        <path
          d="M20 2C10.6 2 3 9.6 3 19c0 10.5 14.4 23.6 17 26.2 2.6-2.6 17-15.7 17-26.2C37 9.6 29.4 2 20 2z"
          fill={selected ? '#012348' : theme.fill}
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="18.5" r="8" fill="#FFFFFF" />
        <circle cx="20" cy="18.5" r="4.2" fill={selected ? '#F59E0B' : theme.dot} />
        <path
          d="M14 48.5 C 18 46.5, 22 46.5, 20 50.5 C 18.5 53, 23 53, 27 49.5"
          fill="none"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function TemplePopup({ place, language, isEn, onClose }) {
  const name = localize(place.name, language);
  return (
    <div
      role="dialog"
      aria-label={name}
      onClick={(e) => e.stopPropagation()}
      className="relative z-30 mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-2xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={isEn ? 'Close popup' : 'पॉपअप बंद करा'}
        className="absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0F172A] shadow-sm hover:bg-[#F1F5F9]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-12">
        <div className="bg-[#F8FAFC] p-2 sm:col-span-5 sm:p-2.5">
          <img
            src={place.image}
            alt={name}
            width={480}
            height={360}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/temples/ganesh-mandir.svg';
            }}
            className="aspect-[16/10] h-full w-full rounded-xl object-cover sm:aspect-auto sm:min-h-[205px]"
          />
        </div>

        <div className="flex flex-col justify-between gap-3 p-4 sm:col-span-7 sm:p-5">
          <div className="space-y-2 pr-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">{localize(place.category, language)}</Badge>
              <span className="text-xs font-semibold text-[#64748B]">{localize(place.deityOrType, language)}</span>
            </div>
            <h2 className="text-base font-extrabold text-[var(--color-primary)] sm:text-lg">{name}</h2>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" aria-hidden="true" />
              <span>{localize(place.plusCode, language)}</span>
            </p>
            <p className="text-xs leading-relaxed text-[var(--color-text)] sm:text-sm">{localize(place.description, language)}</p>
          </div>

          <div className="border-t border-[#F1F5F9] pt-2.5">
            <a
              href={place.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#0F5156] px-4 py-1.5 text-xs font-bold text-white no-underline transition-colors hover:bg-[#012348]"
            >
              <span>{isEn ? 'View More / Google Maps' : 'अधिक माहिती पहा'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TemplesSection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [selectedId, setSelectedId] = useState(null);

  const selectedPlace = NEJ_TEMPLES.find((p) => p.id === selectedId) || null;

  useEffect(() => {
    if (!selectedId) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);

  const togglePin = (id) => setSelectedId((prev) => (prev === id ? null : id));

  return (
    <div className="space-y-4" onClick={() => setSelectedId(null)}>
      <p className="text-sm text-[var(--color-text-muted)]">
        {isEn
          ? 'Religious places along the winding trail of Mauje Nej-Shivpuri. Click any pin to view details.'
          : 'नेज गावातील प्रमुख धार्मिक स्थळे व प्रार्थनास्थळांची नमुना माहिती खालीलप्रमाणे आहे. माहिती पाहण्यासाठी कोणत्याही पिनवर क्लिक करा.'}
      </p>

      {/* Desktop & Tablet Continuous Line-Art Winding Path */}
      <div className="relative mx-auto hidden w-full max-w-5xl py-4 md:block">
        <div className="relative aspect-[1000/720] w-full">
          <svg viewBox="0 0 1000 720" className="h-full w-full overflow-visible" aria-hidden="true">
            <path
              d={DESKTOP_PATH}
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {NEJ_TEMPLES.map((place, idx) => {
            const pt = DESKTOP_NODES[idx] || DESKTOP_NODES[DESKTOP_NODES.length - 1];
            const isSelected = place.id === selectedId;
            const theme = getPinTheme(place);
            const shortName = localize(place.shortLabel || place.name, language);
            return (
              <button
                key={place.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePin(place.id);
                }}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                aria-pressed={isSelected}
                title={localize(place.name, language)}
                className={`group absolute -translate-x-1/2 -translate-y-full cursor-pointer transition-transform focus-visible:outline-none ${
                  isSelected ? 'z-20 scale-110' : 'z-10 hover:z-20'
                }`}
              >
                <span className="flex flex-col items-center">
                  <FilledPin theme={theme} selected={isSelected} />
                  <span
                    className={`mt-1.5 max-w-[148px] truncate rounded-lg border px-2.5 py-0.5 text-[11px] font-bold shadow-xs transition-colors ${
                      isSelected
                        ? 'border-[#012348] bg-[#012348] text-white'
                        : 'border-[#FDE68A] bg-[#FEFCE8] text-[#0F172A] group-hover:border-[#012348]'
                    }`}
                  >
                    {shortName}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Responsive Vertical Winding Line Path */}
      <div className="relative mx-auto max-w-md py-2 md:hidden">
        <svg
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-1/2 h-[calc(100%-2rem)] w-20 -translate-x-1/2"
        >
          <path
            d="M50 0 C 90 55, 90 95, 50 140 C 10 185, 10 235, 50 280 C 90 325, 90 375, 50 420 C 10 465, 10 515, 50 560 C 90 605, 90 655, 50 700 C 10 745, 10 795, 50 840 C 90 885, 90 945, 50 1000"
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative space-y-3.5">
          {NEJ_TEMPLES.map((place, idx) => {
            const isSelected = place.id === selectedId;
            const theme = getPinTheme(place);
            const isLeft = idx % 2 === 0;
            const shortName = localize(place.shortLabel || place.name, language);
            return (
              <div key={place.id} className={`flex ${isLeft ? 'justify-start pr-8' : 'justify-end pl-8'}`}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePin(place.id);
                  }}
                  aria-pressed={isSelected}
                  className={`group flex w-[82%] cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left shadow-xs transition-colors ${
                    isSelected
                      ? 'border-[#012348] bg-[#EEF3FA]'
                      : 'border-[#FDE68A] bg-[#FEFCE8] hover:border-[#012348]'
                  }`}
                >
                  <FilledPin theme={theme} selected={isSelected} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-[#0F172A]">{shortName}</span>
                    <span className="block truncate text-xs text-[#64748B]">{localize(place.plusCode, language)}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {selectedPlace ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setSelectedId(null)}
        >
          <TemplePopup place={selectedPlace} language={language} isEn={isEn} onClose={() => setSelectedId(null)} />
        </div>
      ) : null}
    </div>
  );
}
