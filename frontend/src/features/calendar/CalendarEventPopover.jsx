import { useState } from 'react';
import {
  ArrowRight,
  CalendarPlus,
  Clock,
  Download,
  MapPin,
  Phone,
  Share2,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CALENDAR_TYPES, EVENT_COLOR_MAP, WEEKDAYS_FULL } from '../../data/calendar2026';
import { localize } from '../../lib/localize';
import { Dialog, DialogContent } from '../../components/ui/dialog';
import { downloadCalendarPdf, downloadEventIcs } from './calendarPdf';

function formatDayHeading(dateStr, language) {
  const d = new Date(`${dateStr}T00:00:00`);
  const dayName = (WEEKDAYS_FULL[language] || WEEKDAYS_FULL.mr)[d.getDay()];
  return `${dateStr} • ${dayName}`;
}

export function CalendarEventPopover({ selectedDate, events, language, onClose }) {
  const isEn = language === 'en';
  const [copiedId, setCopiedId] = useState('');

  const handleShare = async (ev) => {
    const shareUrl = `${window.location.origin}/gp/calendar`;
    const text = `${localize(ev.title, language)} (${ev.date}) — ${shareUrl}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: localize(ev.title, language), text, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopiedId(ev.id);
      window.setTimeout(() => setCopiedId(''), 2000);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <Dialog open={Boolean(selectedDate)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        title={selectedDate ? formatDayHeading(selectedDate, language) : ''}
        className="max-h-[88dvh] max-w-2xl overflow-y-auto border-2 border-[#E8C99E] bg-[#FFFFFF] p-4 text-[#3D2918] sm:p-6"
      >
        {events.length === 0 ? (
          <div className="space-y-4 py-3 text-center">
            <p className="text-sm font-semibold text-[#80664D]">
              {isEn
                ? 'No Gram Sabha, holiday, or special event is scheduled on this date.'
                : 'या तारखेला कोणताही कार्यक्रम, ग्रामसभा किंवा शासकीय सुट्टी नोंदवलेली नाही.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#B45309] px-4 py-2 text-xs font-bold text-white hover:bg-[#92400E]"
            >
              {isEn ? 'Close' : 'बंद करा'}
            </button>
          </div>
        ) : (
          <div className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {events.map((ev) => {
              const colorMeta = EVENT_COLOR_MAP[ev.type] || EVENT_COLOR_MAP.dinvishesh;
              const typeObj = CALENDAR_TYPES.find((t) => t.id === ev.type);
              const monthIdx = Number(ev.date.split('-')[1]) - 1;

              return (
                <article
                  key={ev.id}
                  className="space-y-3 rounded-xl border border-[#E8C99E] bg-[#FFF9F0]/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${colorMeta.pill}`}>
                      <span className={`h-2 w-2 rounded-full ${colorMeta.dot}`} />
                      <span>{typeObj ? localize(typeObj.label, language) : ev.type}</span>
                    </span>
                    <span className="rounded-md bg-[#FDE4B8] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                      {localize(ev.status, language)}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold text-[#92400E]">
                    {localize(ev.title, language)}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#3D2918]">
                    {localize(ev.desc, language)}
                  </p>

                  <dl className="grid grid-cols-1 gap-2 rounded-lg border border-[#F0D8B5] bg-white p-3 text-xs text-[#3D2918] sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                      <div><dt className="font-bold text-[#80664D]">{isEn ? 'Time' : 'वेळ'}</dt><dd>{localize(ev.time, language)}</dd></div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                      <div><dt className="font-bold text-[#80664D]">{isEn ? 'Location' : 'ठिकाण'}</dt><dd>{localize(ev.location, language)}</dd></div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                      <div><dt className="font-bold text-[#80664D]">{isEn ? 'Organizer' : 'आयोजक विभाग'}</dt><dd>{localize(ev.organizer, language)}</dd></div>
                    </div>
                    {ev.contact ? (
                      <div className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                        <div><dt className="font-bold text-[#80664D]">{isEn ? 'Contact' : 'संपर्क क्रमांक'}</dt><dd>{ev.contact}</dd></div>
                      </div>
                    ) : null}
                    <div className="sm:col-span-2 text-[11px] text-[#80664D]">
                      {isEn ? 'Last updated' : 'शेवटचे अद्यतन'}: {ev.updatedAt}
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {ev.to ? (
                      <Link
                        to={ev.to}
                        onClick={onClose}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#B45309] px-3 py-1.5 text-xs font-bold text-white no-underline hover:bg-[#92400E]"
                      >
                        <span>{isEn ? 'View Details' : 'तपशील पाहा'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : null}
                    {ev.noticePdf ? (
                      <button
                        type="button"
                        onClick={() => downloadCalendarPdf(monthIdx)}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#B45309] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#92400E]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isEn ? 'Download Notice' : 'सूचना डाउनलोड करा'}</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(ev, language)}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E8C99E] bg-white px-3 py-1.5 text-xs font-bold text-[#92400E] hover:bg-[#FFF0D6]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isEn ? 'Add to Calendar' : 'कॅलेंडरमध्ये जोडा'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(ev)}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E8C99E] bg-white px-3 py-1.5 text-xs font-bold text-[#92400E] hover:bg-[#FFF0D6]"
                    >
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {copiedId === ev.id
                          ? isEn ? 'Link Copied!' : 'लिंक कॉपी झाली!'
                          : isEn ? 'Share Link' : 'लिंक शेअर करा'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-9 cursor-pointer items-center rounded-lg bg-[#B45309] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#92400E]"
              >
                {isEn ? 'Close' : 'बंद करा'}
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
