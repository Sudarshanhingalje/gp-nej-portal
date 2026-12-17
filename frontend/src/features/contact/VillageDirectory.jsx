import { Phone, ShieldCheck } from 'lucide-react';
import { VILLAGE_SERVICE_CONTACTS } from '../../data/villageContacts';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';

export function VillageDirectory() {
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
              ? 'Official service contacts only (Citizen privacy protected)'
              : 'केवळ अधिकृत सेवा संपर्क (नागरिकांची वैयक्तिक गोपनीयता सुरक्षित)'}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {VILLAGE_SERVICE_CONTACTS.map((item) => {
          const isNumeric = /^\d+$/.test(item.phone);
          return (
            <Card key={item.id} className="border border-[#E2E8F0] bg-white shadow-xs">
              <CardContent className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#0F172A]">
                    {localize(item.role, language)}
                  </h3>
                  {!item.verified ? (
                    <Badge variant="sample" className="shrink-0 text-[10px]">
                      {isEn ? 'Verify' : 'पडताळणी'}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-xs text-[#64748B]">{localize(item.dept, language)}</p>
                {isNumeric ? (
                  <a
                    href={`tel:${item.phone}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] no-underline hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.phone}</span>
                  </a>
                ) : (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#475569]">
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.phone}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
