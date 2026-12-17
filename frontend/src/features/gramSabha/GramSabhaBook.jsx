import { useEffect, useMemo, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { GRAM_SABHA_RECORDS, GRAM_SABHA_YEARS } from '../../data/gramSabhaRecords';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import './gramSabhaBook.css';

export function GramSabhaBook() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [year, setYear] = useState(GRAM_SABHA_YEARS[GRAM_SABHA_YEARS.length - 1]);
  const [pageIdx, setPageIdx] = useState(0);

  const yearMeetings = useMemo(
    () => GRAM_SABHA_RECORDS.filter((rec) => rec.year === year),
    [year]
  );

  const safeIdx = Math.min(pageIdx, Math.max(0, yearMeetings.length - 1));
  const current = yearMeetings[safeIdx];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') setPageIdx((p) => Math.max(0, p - 1));
      if (e.key === 'ArrowRight') setPageIdx((p) => Math.min(yearMeetings.length - 1, p + 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [yearMeetings.length]);

  const handleYearChange = (nextYear) => {
    setYear(nextYear);
    setPageIdx(0);
  };

  if (!current) return null;

  const yearLabel = formatNumber(year, language, { useGrouping: false });
  const points = current.points[language] || current.points.mr;
  const resolutions = current.resolutions[language] || current.resolutions.mr;

  return (
    <div className="gs-desk">
      <div className="mx-auto mb-3 max-w-2xl rounded-lg bg-[#F3E9C9] px-3 py-1.5 text-center text-xs font-semibold text-[#2A2A3A] sm:text-sm">
        {isEn
          ? 'Upcoming Gram Sabha date, time & agenda will be published on the Gram Panchayat notice board.'
          : 'आगामी ग्रामसभेची तारीख, वेळ व विषयपत्रिका ग्रामपंचायतीच्या सूचना फलकावर प्रसिद्ध केली जाईल.'}
      </div>

      {/* Year Selector */}
      <div className="mb-2 flex flex-wrap gap-2">
        {GRAM_SABHA_YEARS.map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => handleYearChange(y)}
            className={`cursor-pointer rounded-lg border-2 px-3.5 py-1.5 text-sm font-bold transition-colors ${
              year === y
                ? 'border-[#8B2E2E] bg-[#FBF6E6] text-[#8B2E2E]'
                : 'border-transparent bg-[#F3E9C9] text-[#2A2A3A] hover:bg-[#FBF6E6]'
            }`}
          >
            {formatNumber(y, language, { useGrouping: false })}
          </button>
        ))}
      </div>

      {/* Meeting Tabs */}
      <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
        {yearMeetings.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setPageIdx(idx)}
            className={`shrink-0 cursor-pointer rounded-t-lg border-b-3 px-3 py-1.5 text-xs font-semibold sm:text-sm ${
              safeIdx === idx
                ? 'border-[#8B2E2E] bg-[#FBF6E6] font-bold text-[#8B2E2E]'
                : 'border-transparent bg-[#F3E9C9] text-[#2A2A3A]'
            }`}
          >
            {localize(m.shortDate, language)}
            {m.isExtra ? ' ★' : ''}
          </button>
        ))}
      </div>

      {/* Open Ledger Book */}
      <div className="gs-book">
        {/* Left Page */}
        <div className="gs-page text-sm">
          <div className="text-xs text-[#6B6552]">
            {isEn
              ? `Entry No. ${current.entryNo} • Year ${yearLabel}`
              : `नोंद क्र. ${formatNumber(current.entryNo, language)} · वर्ष ${yearLabel}`}
          </div>

          <h2 className="text-lg font-extrabold text-[#8B2E2E]">
            {localize(current.title, language)}
            {current.isExtra ? (
              <span className="ml-2 inline-block rounded bg-[#D9534F] px-2 py-0.5 text-[11px] font-bold text-white">
                {isEn ? 'Special' : 'अतिरिक्त'}
              </span>
            ) : null}
          </h2>

          <div className="space-y-0.5">
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Date' : 'दिनांक'}</strong>
              <span>{localize(current.shortDate, language)} {yearLabel}</span>
            </div>
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Type' : 'प्रकार'}</strong>
              <span>{localize(current.type, language)}</span>
            </div>
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Chair' : 'अध्यक्ष'}</strong>
              <span>{localize(current.chairperson, language)}</span>
            </div>
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Vice Chair' : 'उपाध्यक्ष'}</strong>
              <span>{localize(current.viceChairperson, language)}</span>
            </div>
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Attendance' : 'उपस्थिती'}</strong>
              <span>
                {formatNumber(current.attendance, language)} {isEn ? 'citizens' : 'नागरिक'}
              </span>
            </div>
            <div className="flex gap-2">
              <strong className="min-w-[88px] text-[#6B6552]">{isEn ? 'Secretary' : 'सचिव'}</strong>
              <span>{localize(current.secretary, language)}</span>
            </div>
          </div>

          <h3 className="mt-6 inline-block border-b-2 border-[#8B2E2E] text-sm font-bold text-[#2A2A3A]">
            {isEn ? 'Meeting Photos' : 'छायाचित्रे'}
          </h3>
          <div className="mt-2 flex gap-2.5">
            {[-2, 1.5, -1].map((deg, idx) => (
              <div
                key={idx}
                style={{ transform: `rotate(${deg}deg)` }}
                className="gs-photo-card"
                aria-label={isEn ? `Meeting photo ${idx + 1}` : `सभेचे छायाचित्र ${idx + 1}`}
              >
                <Camera className="h-5 w-5 text-[#6B6552]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Page */}
        <div key={current.id} className="gs-page gs-turn-right text-sm">
          <h3 className="inline-block border-b-2 border-[#8B2E2E] text-sm font-bold text-[#2A2A3A]">
            {isEn ? 'Agenda & Discussion Points' : 'चर्चेचे मुद्दे'}
          </h3>
          <ol className="m-0 list-decimal pl-5">
            {points.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ol>

          <h3 className="mt-6 inline-block border-b-2 border-[#8B2E2E] text-sm font-bold text-[#2A2A3A]">
            {isEn ? 'Approved Resolutions' : 'मंजूर ठराव'}
          </h3>
          <ul className="m-0 list-none p-0">
            {resolutions.map((res, idx) => (
              <li key={idx} className="font-semibold text-[#1E293B]">
                <span className="mr-1.5 text-[#2F7D4F]">✔</span>
                <span>{res}</span>
              </li>
            ))}
          </ul>

          <div className="gs-stamp">{isEn ? 'SAMPLE' : 'नमुना'}</div>
        </div>
      </div>

      {/* Pagination Bar */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={safeIdx === 0}
          onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F3E9C9] px-4 py-2 text-xs font-bold text-[#2A2A3A] disabled:cursor-default disabled:opacity-40 sm:text-sm"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isEn ? 'Previous' : 'मागची'}</span>
        </button>

        <span className="text-xs font-semibold text-[#E8DCC0] sm:text-sm">
          {isEn
            ? `Page ${safeIdx + 1} / ${yearMeetings.length} (${year})`
            : `पान ${formatNumber(safeIdx + 1, language)} / ${formatNumber(yearMeetings.length, language)} (${yearLabel})`}
        </span>

        <button
          type="button"
          disabled={safeIdx >= yearMeetings.length - 1}
          onClick={() => setPageIdx((p) => Math.min(yearMeetings.length - 1, p + 1))}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F3E9C9] px-4 py-2 text-xs font-bold text-[#2A2A3A] disabled:cursor-default disabled:opacity-40 sm:text-sm"
        >
          <span>{isEn ? 'Next' : 'पुढची'}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
