import { Building2 } from 'lucide-react';
import { GP_OFFICE_PIN, WARD_MAP_DATA } from '../../data/wardMapData';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { useWardMap } from './useWardMap';

export function WardMapSvg() {
  const language = useUiStore((s) => s.language);
  const { selectedPin, openPinPopup } = useWardMap();
  const isEn = language === 'en';

  return (
    <div className="relative w-full min-w-[740px] select-none overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#F5F3E8]">
      <img
        src="/images/maps/nej-shivpuri-map.svg"
        alt={isEn ? 'Nej and Shivpuri Unified Ward Map' : 'नेज आणि शिवपुरी अखंड प्रभाग नकाशा'}
        draggable={false}
        className="block h-auto w-full object-cover"
      />

      {/* Highlighted Gram Panchayat Office Box between Ward 2 & Ward 3 */}
      <div
        style={{ left: `${GP_OFFICE_PIN.leftPct}%`, top: `${GP_OFFICE_PIN.topPct}%` }}
        className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-lg border-2 border-[#F59E0B] bg-[#012348] px-2.5 py-1 text-[11px] font-extrabold whitespace-nowrap text-white shadow-md"
      >
        <Building2 className="h-3.5 w-3.5 shrink-0 text-[#FDE047]" aria-hidden="true" />
        <span>{localize(GP_OFFICE_PIN.label, language)}</span>
      </div>

      {/* Interactive Ward Pins across Nej & Shivpuri */}
      {WARD_MAP_DATA.map((ward) => {
        const wardText = isEn
          ? `Ward ${ward.wardNumber}`
          : `प्रभाग ${formatNumber(ward.wardNumber, language)}`;

        return (
          <div
            key={ward.wardNumber}
            style={{ left: `${ward.leftPct}%`, top: `${ward.topPct}%` }}
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          >
            <span className="mb-1 rounded-full border border-[#CBD5E1] bg-white/95 px-2 py-0.5 text-[11px] font-extrabold whitespace-nowrap text-[#0F172A] shadow-xs">
              {wardText}
            </span>
            <div className="flex items-center gap-1">
              {ward.members.map((member, idx) => {
                const memberName = localize(member.name, language);
                const isSelected =
                  selectedPin?.wardNumber === ward.wardNumber &&
                  selectedPin?.memberIndex === idx;
                return (
                  <button
                    key={member.name.en}
                    type="button"
                    aria-label={`${wardText} - ${memberName}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openPinPopup(ward.wardNumber, idx);
                    }}
                    className={`group relative h-10 w-8 cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012348] sm:h-12 sm:w-10 lg:h-14 lg:w-11 ${
                      isSelected ? 'scale-110 drop-shadow-[0_0_3px_rgba(1,35,72,0.55)]' : 'drop-shadow-[0_2px_2px_rgba(15,23,42,0.32)]'
                    }`}
                  >
                    <svg viewBox="0 0 48 60" className="block h-full w-full overflow-visible" aria-hidden="true">
                      <defs>
                        <clipPath id={`ward-avatar-${ward.wardNumber}-${idx}`}>
                          <circle cx="24" cy="21" r="13" />
                        </clipPath>
                      </defs>
                      <path
                        d="M24 2.5C12.2 2.5 3.5 11.1 3.5 22.1c0 13.2 20.5 34.8 20.5 34.8s20.5-21.6 20.5-34.8C44.5 11.1 35.8 2.5 24 2.5Z"
                        fill="white"
                        stroke="#CBD5E1"
                        strokeWidth="2"
                      />
                      <circle cx="24" cy="21" r="14.5" fill={ward.color} stroke="white" strokeWidth="2" />
                      {member.photoUrl ? (
                        <image
                          href={member.photoUrl}
                          x="11"
                          y="8"
                          width="26"
                          height="26"
                          preserveAspectRatio="xMidYMid slice"
                          clipPath={`url(#ward-avatar-${ward.wardNumber}-${idx})`}
                        />
                      ) : (
                        <g
                          clipPath={`url(#ward-avatar-${ward.wardNumber}-${idx})`}
                          fill="none"
                          stroke="white"
                          strokeLinecap="round"
                          strokeWidth="2.5"
                        >
                          <circle cx="24" cy="17.5" r="4.2" />
                          <path d="M15.5 30c.8-4.7 3.9-7.1 8.5-7.1s7.7 2.4 8.5 7.1" />
                        </g>
                      )}
                      <path d="M15 9.5c2.3-2.5 5.5-3.8 9-3.8" fill="none" stroke="white" strokeLinecap="round" strokeWidth="1.5" opacity=".8" />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
