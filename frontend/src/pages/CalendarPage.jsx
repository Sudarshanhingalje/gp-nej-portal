import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Download, Grid3X3, Printer } from 'lucide-react';
import {
  CALENDAR_EVENTS_2026,
  CALENDAR_TYPES,
  CALENDAR_YEAR,
  MONTHS_DATA,
} from '../data/calendar2026';
import { formatNumber } from '../lib/format';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { CalendarEventPopover } from '../features/calendar/CalendarEventPopover';
import { MonthlyCalendarGrid, YearlyCalendarGrid } from '../features/calendar/CalendarGrid';
import { downloadCalendarPdf } from '../features/calendar/calendarPdf';

export default function CalendarPage() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [viewMode, setViewMode] = useState('month');
  const [monthIdx, setMonthIdx] = useState(() => new Date().getMonth());
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

  const todayIso = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }, []);

  const filteredEvents = useMemo(
    () => CALENDAR_EVENTS_2026.filter((e) => typeFilter === 'all' || e.type === typeFilter),
    [typeFilter]
  );

  const eventsByDate = useMemo(() => {
    const map = {};
    for (const item of filteredEvents) {
      if (!map[item.date]) map[item.date] = [];
      map[item.date].push(item);
    }
    return map;
  }, [filteredEvents]);

  const selectedDayEvents = selectedDate ? eventsByDate[selectedDate] || [] : [];

  return (
    <>
      <PageMeta
        title={
          isEn
            ? `GP Annual Calendar ${CALENDAR_YEAR} | Gram Panchayat Nej`
            : `ग्रामपंचायत वार्षिक दिनदर्शिका ${formatNumber(CALENDAR_YEAR, language)} | ग्रामपंचायत नेज`
        }
      />
      <div className="gp-calendar-print-area min-h-screen bg-[#FFF9F0] text-[#3D2918]">
        <div className="mx-auto w-full max-w-[1440px] px-3 py-6 sm:px-6 lg:px-10">
          {/* Saffron Classic Calendar Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#92400E] p-4 text-[#FFFFFF] shadow-md sm:p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B45309] text-[#FFFFFF] ring-2 ring-[#F59E0B]">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <h1 className="text-xl font-extrabold text-[#FFFFFF] sm:text-3xl">
                  {isEn
                    ? `Gram Panchayat Annual Calendar ${CALENDAR_YEAR}`
                    : `ग्रामपंचायत वार्षिक दिनदर्शिका ${formatNumber(CALENDAR_YEAR, language)}`}
                </h1>
              </div>
              <p className="mt-1.5 text-xs text-[#FDE4B8] sm:text-sm">
                {isEn
                  ? 'Click any date to view full event details, download notices, or add to your calendar.'
                  : 'कोणत्याही तारखेवर क्लिक करा — कार्यक्रमाचे संपूर्ण तपशील पॉपअपमध्ये पाहता येतील.'}
              </p>
            </div>

            <div className="gp-no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#B45309] px-3.5 py-2 text-xs font-bold text-[#FFFFFF] ring-1 ring-[#FDE4B8]/40 hover:bg-[#78350F] sm:text-sm"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Print' : 'प्रिंट करा'}</span>
              </button>
              <button
                type="button"
                onClick={() => downloadCalendarPdf(viewMode === 'month' ? monthIdx : null)}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#92400E] hover:bg-[#FFF0D6] sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Save PDF' : 'PDF सेव्ह करा'}</span>
              </button>
            </div>
          </div>

          {/* Single Combined Filter + Right-Aligned Month Controls Bar */}
          <div className="gp-no-print mb-4 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {CALENDAR_TYPES.map((tItem) => {
                const active = typeFilter === tItem.id;
                return (
                  <button
                    key={tItem.id}
                    type="button"
                    onClick={() => setTypeFilter(tItem.id)}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#B45309] bg-[#B45309] text-[#FFFFFF] shadow-xs'
                        : 'border-[#E8C99E] bg-[#FFFFFF] text-[#3D2918] hover:bg-[#FFF0D6]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active ? '#FFFFFF' : tItem.color }}
                    />
                    <span>{localize(tItem.label, language)}</span>
                  </button>
                );
              })}
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              {viewMode === 'month' ? (
                <>
                  <span className="mr-1 rounded-lg bg-[#FDE4B8] px-2.5 py-1.5 text-xs font-extrabold text-[#92400E] sm:text-sm">
                    {MONTHS_DATA[monthIdx][language]} {formatNumber(CALENDAR_YEAR, language)}
                  </span>
                  <button
                    type="button"
                    aria-label={isEn ? 'Previous month' : 'मागील महिना'}
                    onClick={() => {
                      setMonthIdx((prev) => (prev + 11) % 12);
                      setSelectedDate('');
                    }}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E8C99E] bg-[#FFFFFF] text-[#3D2918] shadow-2xs transition-colors hover:bg-[#FFF0D6]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={isEn ? 'Next month' : 'पुढील महिना'}
                    onClick={() => {
                      setMonthIdx((prev) => (prev + 1) % 12);
                      setSelectedDate('');
                    }}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E8C99E] bg-[#FFFFFF] text-[#3D2918] shadow-2xs transition-colors hover:bg-[#FFF0D6]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'month' ? 'year' : 'month')}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-bold shadow-2xs transition-colors sm:text-sm ${
                  viewMode === 'year'
                    ? 'border-[#B45309] bg-[#B45309] text-[#FFFFFF]'
                    : 'border-[#E8C99E] bg-[#FFFFFF] text-[#3D2918] hover:bg-[#FFF0D6]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {viewMode === 'month'
                    ? isEn ? '12 Months' : '१२ महिने'
                    : isEn ? 'Month View' : 'मासिक व्ह्यू'}
                </span>
              </button>
            </div>
          </div>

          {/* Full-Width Calendar Canvas */}
          {viewMode === 'year' ? (
            <YearlyCalendarGrid
              eventsByDate={eventsByDate}
              todayIso={todayIso}
              language={language}
              onSelectMonth={(mIdx, dateStr = '') => {
                setMonthIdx(mIdx);
                setSelectedDate(dateStr);
                setViewMode('month');
              }}
            />
          ) : (
            <MonthlyCalendarGrid
              monthIdx={monthIdx}
              eventsByDate={eventsByDate}
              selectedDate={selectedDate}
              todayIso={todayIso}
              onSelectDate={setSelectedDate}
              language={language}
            />
          )}
        </div>
      </div>

      <CalendarEventPopover
        selectedDate={selectedDate}
        events={selectedDayEvents}
        language={language}
        onClose={() => setSelectedDate('')}
      />
    </>
  );
}
