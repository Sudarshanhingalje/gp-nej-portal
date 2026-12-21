import { Landmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HISTORY_NOTE, HISTORY_PARAGRAPHS } from '../../data/village';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card, CardContent } from '../../components/ui/card';

export function HistorySection({ asHeading = 'h2' }) {
  const { t } = useTranslation(['about', 'home']);
  const language = useUiStore((s) => s.language);
  const paragraphs = HISTORY_PARAGRAPHS[language] || HISTORY_PARAGRAPHS.mr;

  return (
    <Section id="history">
      <SectionTitle
        title={t('home:historyTitle')}
        as={asHeading}
        to={asHeading === 'h2' ? '/history' : undefined}
        illustration={{ src: '/images/sections/heritage-montage.png', alt: '' }}
      />

      <Card className="overflow-hidden border border-[#E2E8F0] bg-white shadow-xs">
        <div className="grid grid-cols-1 items-start gap-6 p-5 sm:p-6 lg:grid-cols-12">
          <CardContent className="space-y-3 p-0 lg:col-span-7">
            <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
              <Landmark className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
              <h3 className="text-lg font-bold">{t('about:historyHeading')}</h3>
            </div>

            {paragraphs.map((para, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
                {para}
              </p>
            ))}

            <p className="rounded-lg border-l-4 border-[var(--color-gold)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm">
              {localize(HISTORY_NOTE, language)}
            </p>
          </CardContent>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <img
                src="/images/slide-village-gate.jpg"
                alt={t('about:historyHeading')}
                width={640}
                height={420}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Card>
    </Section>
  );
}
