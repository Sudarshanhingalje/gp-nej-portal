import { Award, GraduationCap, Shield, UserCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRIDE_SECTIONS } from '../../data/galleryPride';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';

const SECTION_ICONS = {
  soldiers: Shield,
  students: GraduationCap,
  personalities: Award,
};

export function PrideSection() {
  const { t } = useTranslation('gallery');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-8">
      <p className="text-base text-[var(--color-text-muted)]">{t('prideSubtitle')}</p>

      {PRIDE_SECTIONS.map((sec) => {
        const Icon = SECTION_ICONS[sec.id] || Award;
        return (
          <Card key={sec.id} className="border-t-4 border-t-[var(--color-gold)] bg-white shadow-xs">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
                  <Icon className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
                  <h2 className="text-lg sm:text-xl">{localize(sec.title, language)}</h2>
                </div>
                <span className="text-xs font-medium text-[var(--color-text-muted)]">
                  {localize(sec.note, language)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sec.cards.map((card) => (
                  <div
                    key={card.id}
                    className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF3FA] text-[#012348]">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {localize(card.title, language)}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {localize(card.subtitle, language)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
