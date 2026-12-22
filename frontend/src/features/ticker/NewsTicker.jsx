import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FORMS_DATA } from '../../data/forms';
import { QUARTERLY_NOTICES, splitNoticesByLifecycle } from '../../data/noticesQuarterly';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { useEvents } from '../events/useEvents';

const MAX_TICKER_ITEMS = 10;

const DATE_LOCALES = {
  mr: 'mr-IN-u-nu-deva',
  hi: 'hi-IN-u-nu-deva',
  en: 'en-IN',
};

const STATIC_PORTAL_HIGHLIGHTS = [
  {
    id: 'ticker-tax-qr',
    sortDate: '2026-12-10',
    text: {
      mr: 'नागरिक सेवा: घरपट्टी व पाणीपट्टी भरण्यासाठी अधिकृत QR कोड सेवा उपलब्ध आहे',
      en: 'Citizen Service: Official QR Code payment available for House & Water Tax',
    },
  },
  {
    id: 'ticker-facility-water',
    sortDate: '2026-12-08',
    text: {
      mr: 'सुविधा: प्रभागनिहाय पाणीपुरवठा वेळापत्रक व स्वच्छता सेवा अद्ययावत',
      en: 'Facility: Ward-wise water supply schedule & sanitation updates available',
    },
  },
  {
    id: 'ticker-rti-service',
    sortDate: '2026-12-05',
    text: {
      mr: 'नागरिक सेवा: माहितीचा अधिकार (RTI) व जनमाहिती अधिकारी तपशील पोर्टलवर उपलब्ध',
      en: 'Citizen Service: Right to Information (RTI) & PIO details available on portal',
    },
  },
];

function toTimestamp(value) {
  if (!value) return 0;
  const ts = new Date(value).getTime();
  return Number.isFinite(ts) ? ts : 0;
}

export function NewsTicker() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);
  const works = usePortalStore((s) => s.works);
  const { data: events = [] } = useEvents();

  const todayFormatted = useMemo(() => {
    return new Intl.DateTimeFormat(DATE_LOCALES[language] || DATE_LOCALES.mr, {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  }, [language]);

  const activeUpdates = useMemo(() => {
    const { active: activeNotices } = splitNoticesByLifecycle(QUARTERLY_NOTICES);

    const noticeItems = activeNotices.map((n) => ({
      id: `notice-${n.id}`,
      sortDate: toTimestamp(n.date),
      text: {
        mr: `सूचना: ${n.title.mr}`,
        en: `Notice: ${n.title.en}`,
      },
    }));

    const workItems = works.slice(0, 4).map((w, idx) => ({
      id: `work-${w.id}`,
      sortDate: toTimestamp(w.updatedAt || w.date) || 1700000000000 - idx,
      text: {
        mr: `विकासकाम: ${w.title.mr}`,
        en: `Work: ${w.title.en}`,
      },
    }));

    const eventItems = events.slice(0, 3).map((ev, idx) => ({
      id: `ev-${ev.id}`,
      sortDate: toTimestamp(ev.date) || 1690000000000 - idx,
      text: {
        mr: `कार्यक्रम: ${ev.title.mr}`,
        en: `Event: ${ev.title.en}`,
      },
    }));

    const schemeItems = SCHEMES_DETAIL_DATA.slice(0, 3).map((s, idx) => ({
      id: `sch-${s.id}`,
      sortDate: toTimestamp(s.updatedAt || s.date) || 1680000000000 - idx,
      text: {
        mr: `शासकीय योजना: ${s.name.mr}`,
        en: `Scheme: ${s.name.en}`,
      },
    }));

    const formItems = FORMS_DATA.slice(0, 2).map((f, idx) => ({
      id: `form-${f.id}`,
      sortDate: toTimestamp(f.updatedAt || f.date) || 1670000000000 - idx,
      text: {
        mr: `अर्ज व PDF: ${f.name.mr}`,
        en: `Form & PDF: ${f.name.en}`,
      },
    }));

    const highlightItems = STATIC_PORTAL_HIGHLIGHTS.map((item) => ({
      id: item.id,
      sortDate: toTimestamp(item.sortDate),
      text: item.text,
    }));

    return [
      ...noticeItems,
      ...highlightItems,
      ...workItems,
      ...eventItems,
      ...schemeItems,
      ...formItems,
    ]
      .sort((a, b) => b.sortDate - a.sortDate)
      .slice(0, MAX_TICKER_ITEMS);
  }, [works, events]);

  if (activeUpdates.length === 0) return null;

  return (
    <div
      className="w-full border-b border-[#CBD5E1] bg-[#E2E8F0] py-1.5"
      aria-label={t('liveLabel')}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center gap-2.5 px-3 sm:px-6 lg:px-10">
        <div className="shrink-0 rounded-md bg-[#475569] px-3 py-1 text-xs font-bold text-white shadow-xs sm:text-sm">
          <span>{t('liveLabel')}</span>
        </div>

        <span className="hidden shrink-0 rounded bg-white/80 px-2.5 py-1 text-xs font-bold text-[#1E293B] md:inline-block">
          {todayFormatted}
        </span>

        <div className="gp-marquee-wrapper relative flex-1 overflow-hidden">
          <div className="gp-marquee-track items-center gap-8 text-sm font-semibold text-[#B91C1C] sm:text-[15px]">
            {[...activeUpdates, ...activeUpdates].map((item, idx) => (
              <span
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-4 whitespace-nowrap"
              >
                <span>{localize(item.text, language)}</span>
                <span aria-hidden="true" className="font-bold text-[#64748B]">
                  |
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
