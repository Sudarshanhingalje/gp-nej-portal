import { useTranslation } from 'react-i18next';
import { CENSUS_2011 } from '../../data/census';
import { formatNumber, formatPercent } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

function PieChart({ title, centerValue, centerLabel, slices }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:flex-row">
      <div className="relative h-36 w-36 shrink-0">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label={title}>
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="22" />
          {slices.map((s) => {
            const dash = (s.percent / 100) * circumference;
            const currentOffset = offset;
            offset += dash;
            return (
              <circle
                key={s.id}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={s.color}
                strokeWidth="22"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-currentOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-base font-extrabold text-[#012348]">{centerValue}</span>
          <span className="text-[10px] font-semibold text-[#64748B]">{centerLabel}</span>
        </div>
      </div>

      <div className="w-full space-y-2">
        <h4 className="text-sm font-bold text-[var(--color-primary)]">{title}</h4>
        <ul className="m-0 list-none space-y-1.5 p-0">
          {slices.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="flex items-center gap-2 font-medium text-[var(--color-text)]">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
                <span>{s.label}</span>
              </span>
              <span className="font-bold text-[#0F172A]">{s.displayValue}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CensusChart() {
  const { t } = useTranslation('census');
  const language = useUiStore((s) => s.language);

  const malePct = (CENSUS_2011.malePopulation / CENSUS_2011.totalPopulation) * 100;
  const femalePct = (CENSUS_2011.femalePopulation / CENSUS_2011.totalPopulation) * 100;
  const litPct = CENSUS_2011.literacyRate;
  const nonLitPct = 100 - litPct;

  const genderSlices = [
    {
      id: 'male',
      label: localize(CENSUS_2011.rows[1].label, language),
      percent: malePct,
      displayValue: `${formatNumber(CENSUS_2011.malePopulation, language)} (${formatPercent(malePct, language, 1)}%)`,
      color: '#012348',
    },
    {
      id: 'female',
      label: localize(CENSUS_2011.rows[2].label, language),
      percent: femalePct,
      displayValue: `${formatNumber(CENSUS_2011.femalePopulation, language)} (${formatPercent(femalePct, language, 1)}%)`,
      color: '#CF9D5D',
    },
  ];

  const literacySlices = [
    {
      id: 'literate',
      label: localize(CENSUS_2011.rows[6]?.label || { mr: 'एकूण साक्षरता', en: 'Total Literacy', hi: 'कुल साक्षरता' }, language),
      percent: litPct,
      displayValue: `${formatPercent(litPct, language, 1)}%`,
      color: '#059669',
    },
    {
      id: 'male-lit',
      label: localize(CENSUS_2011.rows[7]?.label || { mr: 'पुरुष साक्षरता', en: 'Male Literacy', hi: 'पुरुष साक्षरता' }, language),
      percent: 0,
      displayValue: `${formatPercent(CENSUS_2011.maleLiteracyRate, language, 2)}%`,
      color: '#0284C7',
    },
    {
      id: 'female-lit',
      label: localize(CENSUS_2011.rows[8]?.label || { mr: 'महिला साक्षरता', en: 'Female Literacy', hi: 'महिला साक्षरता' }, language),
      percent: 0,
      displayValue: `${formatPercent(CENSUS_2011.femaleLiteracyRate, language, 2)}%`,
      color: '#D97706',
    },
    {
      id: 'other',
      label: localize({ mr: 'इतर / बालके', en: 'Others / Children', hi: 'अन्य / बच्चे' }, language),
      percent: nonLitPct,
      displayValue: `${formatPercent(nonLitPct, language, 1)}%`,
      color: '#CBD5E1',
    },
  ];

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-bold text-[var(--color-primary)]">{t('chartTitle')}</h3>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PieChart
          title={localize({ mr: 'स्त्री–पुरुष लोकसंख्या प्रमाण', en: 'Gender Distribution', hi: 'स्त्री-पुरुष जनसंख्या अनुपात' }, language)}
          centerValue={formatNumber(CENSUS_2011.totalPopulation, language)}
          centerLabel={localize({ mr: 'एकूण लोकसंख्या', en: 'Total', hi: 'कुल' }, language)}
          slices={genderSlices}
        />

        <PieChart
          title={localize({ mr: 'साक्षरता विश्लेषण', en: 'Literacy Analysis', hi: 'साक्षरता विश्लेषण' }, language)}
          centerValue={`${formatPercent(litPct, language, 1)}%`}
          centerLabel={localize({ mr: 'साक्षरता दर', en: 'Literacy', hi: 'साक्षरता' }, language)}
          slices={literacySlices}
        />
      </div>

      <div className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-xs text-[var(--color-text-muted)]">
        <strong>{t('ageBreakdownTitle')}:</strong> {t('ageBreakdownNote')}
      </div>
    </div>
  );
}
