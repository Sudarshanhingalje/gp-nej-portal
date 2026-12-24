import {
  CALENDAR_YEAR,
  EVENT_COLOR_MAP,
  MONTHS_DATA,
  WEEKDAYS_SHORT,
} from '../../data/calendar2026';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';

function isoDate(monthIdx, day) {
  return `${CALENDAR_YEAR}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getMonthCells(monthIdx) {
  const firstDay = new Date(CALENDAR_YEAR, monthIdx, 1).getDay();
  const totalDays = MONTHS_DATA[monthIdx].days;
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= totalDays; d += 1) cells.push(d);
  return cells;
}

export function MonthlyCalendarGrid({
  monthIdx,
  eventsByDate,
  selectedDate,
  todayIso,
  onSelectDate,
  language,
}) {
  const cells = getMonthCells(monthIdx);
  const weekdays = WEEKDAYS_SHORT[language] || WEEKDAYS_SHORT.mr;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8C99E] bg-[#FFFFFF] shadow-sm">
      <div className="grid grid-cols-7 border-b border-[#E8C99E] bg-[#92400E] text-center text-xs font-extrabold text-[#FFFFFF] sm:text-sm">
        {weekdays.map((day, idx) => (
          <div key={day} className={`py-2.5 ${idx === 0 ? 'text-[#FDE68A]' : ''}`}>
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (!day) {
            return (
              <div
                key={`empty-${idx}`}
                className="min-h-[78px] border-r border-b border-[#F0D8B5] bg-[#FFF9F0]/65 sm:min-h-[104px]"
              />
            );
          }

          const dateStr = isoDate(monthIdx, day);
          const dayEvents = eventsByDate[dateStr] || [];
          const isSunday = idx % 7 === 0;
          const isHoliday = dayEvents.some((e) => e.type === 'holiday');
          const isToday = dateStr === todayIso;
          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => onSelectDate(dateStr)}
              className={`flex min-h-[78px] cursor-pointer flex-col items-start justify-start gap-1 border-r border-b border-[#F0D8B5] p-1 text-left transition-colors sm:min-h-[104px] sm:p-2 ${
                isToday
                  ? 'bg-[#FDE4B8] hover:bg-[#FFF0D6]'
                  : isSelected
                    ? 'bg-[#FFF0D6] ring-2 ring-inset ring-[#B45309]'
                    : 'bg-[#FFFFFF] hover:bg-[#FFF0D6]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold sm:h-7 sm:w-7 sm:text-sm ${
                  isToday
                    ? 'bg-[#B45309] text-[#FFFFFF]'
                    : isHoliday || isSunday
                      ? 'text-[#DC2626]'
                      : 'text-[#3D2918]'
                }`}
              >
                {formatNumber(day, language)}
              </span>

              {dayEvents.length > 0 ? (
                <div className="flex w-full flex-col gap-0.5">
                  {dayEvents.slice(0, 3).map((ev) => {
                    const color = EVENT_COLOR_MAP[ev.type] || EVENT_COLOR_MAP.dinvishesh;
                    return (
                      <span
                        key={ev.id}
                        className={`flex items-center gap-1 truncate rounded border px-1 py-0.5 text-[9px] leading-tight font-bold sm:px-1.5 sm:text-[10.5px] ${color.pill}`}
                      >
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${color.dot}`} />
                        <span className="truncate">{localize(ev.title, language)}</span>
                      </span>
                    );
                  })}
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function YearlyCalendarGrid({ eventsByDate, todayIso, onSelectMonth, language }) {
  const weekdays = WEEKDAYS_SHORT[language] || WEEKDAYS_SHORT.mr;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {MONTHS_DATA.map((month, monthIdx) => {
        const cells = getMonthCells(monthIdx);
        return (
          <div
            key={month.en}
            className="overflow-hidden rounded-2xl border border-[#F0D8B5] bg-[#FFFFFF] shadow-xs transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => onSelectMonth(monthIdx)}
              className="flex w-full cursor-pointer items-center justify-between bg-[#B45309] px-3.5 py-2 text-left text-sm font-extrabold text-[#FFFFFF] hover:bg-[#92400E]"
            >
              <span>
                {month[language]} {formatNumber(CALENDAR_YEAR, language)}
              </span>
              <span className="text-[11px] font-semibold text-[#FDE4B8]">
                {language === 'en' ? 'Open →' : 'पहा →'}
              </span>
            </button>

            <div className="grid grid-cols-7 border-b border-[#F0D8B5] bg-[#FFF9F0] py-1 text-center text-[10px] font-bold text-[#80664D]">
              {weekdays.map((d, i) => (
                <span key={d} className={i === 0 ? 'text-[#DC2626]' : ''}>
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-0.5 p-2 text-center text-[11px]">
              {cells.map((day, idx) => {
                if (!day) return <span key={`e-${idx}`} />;
                const dateStr = isoDate(monthIdx, day);
                const dayEvents = eventsByDate[dateStr] || [];
                const isSunday = idx % 7 === 0;
                const isToday = dateStr === todayIso;
                const mainEvent = dayEvents[0];

                return (
                  <button
                    key={dateStr}
                    type="button"
                    onClick={() => onSelectMonth(monthIdx, dateStr)}
                    title={dayEvents.map((e) => e.title[language]).join(' • ')}
                    className={`mx-auto flex h-7 w-7 cursor-pointer flex-col items-center justify-center rounded-full font-bold ${
                      isToday
                        ? 'bg-[#FDE4B8] text-[#92400E] ring-1 ring-[#B45309]'
                        : mainEvent
                          ? 'bg-[#FFF0D6] text-[#3D2918]'
                          : isSunday
                            ? 'text-[#DC2626]'
                            : 'text-[#3D2918] hover:bg-[#FFF0D6]'
                    }`}
                  >
                    <span className="leading-none">{formatNumber(day, language)}</span>
                    {mainEvent ? (
                      <span
                        className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                          (EVENT_COLOR_MAP[mainEvent.type] || EVENT_COLOR_MAP.dinvishesh).dot
                        }`}
                      />
                    ) : null}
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
