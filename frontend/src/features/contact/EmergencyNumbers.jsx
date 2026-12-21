import { PhoneCall } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EMERGENCY_CONTACTS } from '../../data/programs';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';

export function EmergencyNumbers() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);

  return (
    <Section id="emergency" bg="primary">
      <div className="mb-6 flex flex-row items-end gap-2 border-b-2 border-[var(--color-gold)] sm:gap-4">
        <h2 className="shrink-0 pb-2 text-lg font-bold text-white sm:pb-3 sm:text-2xl md:text-3xl">
          {t('emergencyTitle')}
        </h2>
        <div className="min-w-0 flex-1">
          <img
            src="/images/sections/footer-village-panorama.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="block h-10 w-full object-contain object-bottom sm:h-16 md:h-20 lg:h-24"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {EMERGENCY_CONTACTS.map((item, idx) => (
          <div
            key={item.id}
            className={`flex flex-col justify-between rounded-md border border-[var(--color-gold)]/70 bg-white/10 p-3 text-white sm:p-4 ${
              idx === EMERGENCY_CONTACTS.length - 1 ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="flex items-start gap-2">
              <PhoneCall
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-focus)]"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold">{localize(item.label, language)}</span>
            </div>

            {item.isTel && item.number ? (
              <a
                href={`tel:${item.number}`}
                className="mt-3 inline-flex min-h-[44px] items-center text-2xl font-bold text-[var(--color-focus)] no-underline hover:underline"
              >
                {localize(item.display, language)}
              </a>
            ) : (
              <span className="mt-3 inline-flex min-h-[44px] items-center text-lg font-bold text-white/90">
                {localize(item.display, language)}
              </span>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
