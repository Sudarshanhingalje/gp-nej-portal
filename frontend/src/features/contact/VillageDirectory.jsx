import { Phone, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { VILLAGE_SERVICE_CONTACTS } from '../../data/villageContacts';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

export function VillageDirectory() {
  const { t } = useTranslation('contact');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
        <h2 className="text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
          {isEn
            ? 'Essential Village Public Service Contacts'
            : 'गावातील अत्यावश्यक व सार्वजनिक सेवा संपर्क'}
        </h2>
        <span className="flex items-center gap-1 text-xs font-medium text-[#475569]">
          <ShieldCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          <span>
            {isEn
              ? 'Sample numbers are inactive; no private citizen numbers are listed'
              : 'डमी क्रमांक वापरात नाहीत; नागरिकांचे वैयक्तिक क्रमांक नाहीत'}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {VILLAGE_SERVICE_CONTACTS.map((item) => {
          const isCallable = /^\d{10}$/.test(item.phone) && item.verified && !item.dummy;
          return (
            <Card key={item.id} className="h-full overflow-hidden rounded-2xl border border-[#D9E7F5] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#A9C9E7] hover:shadow-md">
              <CardContent className="flex h-full min-h-40 flex-col p-0 sm:min-h-44">
                <div className="flex min-h-16 items-center gap-2 border-b border-[#E5EEF7] bg-gradient-to-r from-[#F1F7FD] to-white px-3 py-2.5 sm:min-h-20 sm:gap-3 sm:px-4 sm:py-3">
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#287A45] sm:flex sm:h-11 sm:w-11">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="flex-1 text-xs font-extrabold leading-snug text-[#12365A] sm:text-sm sm:leading-6">
                    {localize(item.role, language)}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col px-3 py-2.5 sm:px-4 sm:py-3">
                  <p className="min-h-8 text-[11px] leading-4 text-[#64748B] sm:min-h-10 sm:text-xs sm:leading-5">{localize(item.dept, language)}</p>
                  <div className="mt-auto flex min-h-11 flex-wrap items-center justify-between gap-2 border-t border-[#EEF3F8] pt-2">
                    {isCallable ? (
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#15803D] px-2.5 py-1 text-xs font-extrabold text-white no-underline shadow-xs hover:bg-[#166534] sm:text-sm"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{language === 'en' ? `Call ${item.phone}` : `कॉल: ${item.phone}`}</span>
                      </a>
                    ) : (
                      <p className="flex min-h-9 items-center gap-1.5 text-xs font-bold text-[#334155] sm:text-sm">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#287A45]" aria-hidden="true" />
                        <span>{item.phone}</span>
                      </p>
                    )}
                    {item.dummy || item.dummyLocal ? (
                      <Badge variant="sample" className="shrink-0 text-[10px]">
                        {item.dummyLocal ? t('dummyLocalPhoneLabel') : t('dummyPhoneLabel')}
                      </Badge>
                    ) : !item.verified ? (
                      <Badge variant="sample" className="shrink-0 text-[10px]">
                        {isEn ? 'Verify' : 'पडताळणी'}
                      </Badge>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
