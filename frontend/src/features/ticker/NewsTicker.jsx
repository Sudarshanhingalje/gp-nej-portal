import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { useEvents } from '../events/useEvents';

const DATE_LOCALES = {
  mr: 'mr-IN-u-nu-deva',
  hi: 'hi-IN-u-nu-deva',
  en: 'en-IN',
};

const TAX_QR_UPDATE = {
  id: 'ticker-tax-qr',
  text: {
    mr: 'ऑनलाइन कर भरणा: घरपट्टी व पाणीपट्टी भरण्यासाठी अधिकृत QR कोड सेवा उपलब्ध आहे',
    en: 'Online Tax Payment: Official QR Code payment available for House & Water Tax',
    hi: 'ऑनलाइन कर भुगतान: गृहकर व जलकर के लिए आधिकारिक QR कोड सेवा उपलब्ध है',
  },
};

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
    const workItems = works.slice(0, 3).map((w) => ({
      id: `work-${w.id}`,
      text: {
        mr: `विकासकाम: ${w.title.mr}`,
        en: `Work: ${w.title.en}`,
        hi: `विकास कार्य: ${w.title.hi}`,
      },
    }));

    const eventItems = events.slice(0, 2).map((ev) => ({
      id: `ev-${ev.id}`,
      text: {
        mr: `कार्यक्रम: ${ev.title.mr}`,
        en: `Event: ${ev.title.en}`,
        hi: `कार्यक्रम: ${ev.title.hi}`,
      },
    }));

    const schemeItems = SCHEMES_DETAIL_DATA.slice(0, 3).map((s) => ({
      id: `sch-${s.id}`,
      text: {
        mr: `शासकीय योजना: ${s.name.mr}`,
        en: `Scheme: ${s.name.en}`,
        hi: `शासकीय योजना: ${s.name.hi}`,
      },
    }));

    return [TAX_QR_UPDATE, ...workItems, ...eventItems, ...schemeItems];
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
