import { useEffect, useRef } from 'react';
import { MapPin, User, X } from 'lucide-react';
import { WARD_MAP_DATA } from '../../data/wardMapData';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { WardMapProvider } from './WardMapContext';
import { useWardMap } from './useWardMap';
import { WardMapSvg } from './WardMapSvg';

function WardMapContent() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const { selectedPin, selectWardChip, closePopup } = useWardMap();
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closePopup();
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [closePopup]);

  const activeWard = selectedPin
    ? WARD_MAP_DATA.find((w) => w.wardNumber === selectedPin.wardNumber)
    : null;
  const activeMember = activeWard ? activeWard.members[selectedPin.memberIndex] : null;
  const pinX = activeWard
    ? activeWard.leftPct + (activeWard.members.length === 1 ? 0 : selectedPin.memberIndex === 0 ? -1.5 : 1.5)
    : 50;
  const pinY = activeWard ? activeWard.topPct : 50;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#FFFBEB] px-3.5 py-2 text-xs text-[#78350F] sm:text-sm">
        {isEn
          ? 'Nej & Shivpuri Ward Map — Click any pin to view the ward and member details. Swipe horizontally on mobile.'
          : 'नेज व शिवपुरी अखंड प्रभाग नकाशा — कोणत्याही पिनवर क्लिक केल्यास संबंधित प्रभाग व सदस्याची माहिती पॉपअपमध्ये दिसेल. मोबाईलवर नकाशा बोटाने सरकवता येतो.'}
      </div>

      <div className="flex flex-wrap gap-2">
        {WARD_MAP_DATA.map((ward) => {
          const isActive = selectedPin?.wardNumber === ward.wardNumber;
          return (
            <Button
              key={ward.wardNumber}
              size="sm"
              variant={isActive ? 'primary' : 'outline'}
              onClick={(e) => {
                e.stopPropagation();
                selectWardChip(ward.wardNumber);
              }}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isEn
                  ? `Ward ${ward.wardNumber}`
                  : `प्रभाग ${formatNumber(ward.wardNumber, language)}`}
              </span>
            </Button>
          );
        })}
      </div>

      <div
        ref={containerRef}
        onClick={() => closePopup()}
        className="relative overflow-x-auto rounded-2xl border border-[#CBD5E1] bg-[#FFFDF7] p-2 shadow-xs"
      >
        <div className="relative min-w-[740px]">
          <WardMapSvg />

          {activeWard && activeMember ? (
            <div
              role="dialog"
              aria-label={
                isEn
                  ? `Ward ${activeWard.wardNumber} Member Details`
                  : `प्रभाग ${activeWard.wardNumber} सदस्य माहिती`
              }
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${Math.min(Math.max(pinX, 16), 82)}%`,
                top: `${Math.max(pinY - 3, 14)}%`,
              }}
              className="absolute z-20 w-72 -translate-x-1/2 -translate-y-full rounded-xl border-2 border-[#012348] bg-white p-3.5 shadow-xl"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge variant="primary">
                  {isEn
                    ? `Ward No. ${activeWard.wardNumber}`
                    : `प्रभाग क्र. ${formatNumber(activeWard.wardNumber, language)}`}
                </Badge>
                <button
                  type="button"
                  onClick={closePopup}
                  aria-label={isEn ? 'Close popup' : 'पॉपअप बंद करा'}
                  className="cursor-pointer rounded p-0.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-2.5 flex items-start gap-2.5">
                <div
                  style={{ backgroundColor: activeWard.color }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                >
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0F172A]">
                    {localize(activeMember.name, language)}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-semibold text-[#334155]">
                      {localize(activeMember.gender, language)}
                    </span>
                    <span className="rounded bg-[#EEF3FA] px-2 py-0.5 text-[11px] font-semibold text-[#012348]">
                      {localize(activeMember.category, language)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function WardMapSection() {
  return (
    <WardMapProvider>
      <WardMapContent />
    </WardMapProvider>
  );
}
