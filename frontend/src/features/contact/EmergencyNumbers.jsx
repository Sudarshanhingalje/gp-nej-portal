import { PhoneCall } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EMERGENCY_CONTACTS } from '../../data/programs';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';

export function EmergencyNumbers() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);

  return (
    <Section id="emergency" bg="primary">
      <SectionTitle title={t('emergencyTitle')} light />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {EMERGENCY_CONTACTS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-md border border-[var(--color-gold)]/70 bg-white/10 p-4 text-white"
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
