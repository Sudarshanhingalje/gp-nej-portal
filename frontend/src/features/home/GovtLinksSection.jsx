import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GOVT_LINKS } from '../../data/govtLinks';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';

export function GovtLinksSection() {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);

  return (
    <Section id="govt-links" bg="surface">
      <SectionTitle title={t('govtLinksTitle')} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GOVT_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center justify-between gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] no-underline hover:border-[#F59E0B] hover:bg-[#FEF3C7]/40"
          >
            <span>{localize(item.label, language)}</span>
            <ExternalLink className="h-4 w-4 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </Section>
  );
}
