import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { OFFICIAL_LOGOS } from '../../data/media';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

export function Header() {
  const { t } = useTranslation('common');
  const language = useUiStore((s) => s.language);
  const { emblemIndia, sealMaharashtra, zpKolhapur } = OFFICIAL_LOGOS;

  return (
    <header className="w-full border-b border-[#E5E7EB] bg-white py-1.5 sm:py-2">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-10">
        {/* Left: National Emblem of India + Maharashtra Shasan */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <img
            src={emblemIndia.src}
            alt={localize(emblemIndia.alt, language)}
            width={emblemIndia.width}
            height={emblemIndia.height}
            loading="eager"
            className="h-10 w-auto object-contain sm:h-12 lg:h-14"
          />
          <span className="hidden text-xs font-bold text-[#111827] sm:inline sm:text-sm lg:text-[15px]">
            {t('govShort')}
          </span>
        </div>

        {/* Center: Gram Panchayat Nej + Address + Established */}
        <Link to="/" className="min-w-0 flex-1 px-1.5 text-center leading-tight no-underline">
          <div className="truncate text-base font-bold leading-tight tracking-tight text-[#111827] sm:text-xl lg:text-[26px]">
            {t('gpName')}
          </div>
          <p className="m-0 text-[10px] font-medium leading-tight text-[#4B5563] sm:text-xs lg:text-[13px]">
            {t('gpAddress')}
          </p>
          <p className="m-0 mt-0.5 text-[9px] font-medium leading-tight text-[#6B7280] sm:text-[11px]">
            {t('gpEstablished')}
          </p>
        </Link>

        {/* Right: ZP Kolhapur / PS Hatkanangle + Official Maharashtra & ZP Kolhapur Logos */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden text-right leading-tight md:block">
            <div className="text-sm font-bold text-[#111827]">{t('zpName')}</div>
            <div className="text-xs font-semibold text-[#374151]">{t('psName')}</div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <img
              src={sealMaharashtra.src}
              alt={localize(sealMaharashtra.alt, language)}
              width={sealMaharashtra.width}
              height={sealMaharashtra.height}
              loading="eager"
              className="h-9 w-9 object-contain sm:h-11 sm:w-11 lg:h-13 lg:w-13"
            />
            <img
              src={zpKolhapur.src}
              alt={localize(zpKolhapur.alt, language)}
              width={zpKolhapur.width}
              height={zpKolhapur.height}
              loading="eager"
              className="h-9 w-9 object-contain sm:h-11 sm:w-11 lg:h-13 lg:w-13"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
