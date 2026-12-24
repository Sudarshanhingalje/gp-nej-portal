import { ArrowRight, Clock3, ExternalLink, FileText, IndianRupee, Scale, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA_MANIFEST } from '../config/mediaManifest';
import { RTI_DATA } from '../data/rti';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

const HIGHLIGHT_ICONS = {
  fee: IndianRupee,
  timeline: Clock3,
  format: FileText,
};

export default function RtiPage() {
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={localize(RTI_DATA.pageTitle, language)} />

      <Section>
        <div className="service-page-intro mb-8">
          <span className="service-kicker">{localize(RTI_DATA.kicker, language)}</span>
          <SectionTitle
            title={localize(RTI_DATA.heading, language)}
            subtitle={localize(RTI_DATA.subtitle, language)}
            as="h1"
            illustration={{
              src: MEDIA_MANIFEST.rti.illustration,
              alt: '',
              className:
                'h-14 w-auto max-w-[180px] rounded object-contain sm:h-20 sm:max-w-[240px] lg:h-24 lg:max-w-[280px]',
            }}
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={RTI_DATA.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white no-underline shadow-xs hover:bg-[var(--color-primary-hover)]"
            >
              <span>{localize(RTI_DATA.portalLabel, language)}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/services/forms"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-bold text-[var(--color-primary)] no-underline hover:border-[var(--color-gold)] hover:bg-[var(--color-surface-muted)]"
            >
              <span>{localize(RTI_DATA.formsLabel, language)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
          <UserCheck className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
          <span>{localize(RTI_DATA.officersTitle, language)}</span>
        </h2>
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {RTI_DATA.officers.map((officer) => (
            <Card key={officer.id} className="h-full border-[#E2E8F0] bg-white shadow-xs">
              <CardContent className="flex h-full flex-col gap-2 p-5">
                <Badge variant="neutral" className="w-fit">
                  {localize(officer.role, language)}
                </Badge>
                <h3 className="text-base font-extrabold text-[var(--color-primary)]">
                  {localize(officer.designation, language)}
                </h3>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {localize(officer.office, language)}
                </p>
                <p className="mt-auto border-t border-[var(--color-border)] pt-2.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {localize(officer.note, language)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
          <Scale className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
          <span>{localize(RTI_DATA.highlightsTitle, language)}</span>
        </h2>
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {RTI_DATA.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || FileText;
            return (
              <Card key={item.id} className="h-full border-[#E2E8F0] bg-[var(--color-surface-muted)]/50 shadow-xs">
                <CardContent className="flex h-full flex-col gap-2.5 p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--color-text-muted)]">
                        {localize(item.title, language)}
                      </h3>
                      <p className="text-base font-extrabold text-[var(--color-primary)]">
                        {localize(item.value, language)}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {localize(item.desc, language)}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--color-primary)]">
            <ShieldCheck className="h-5 w-5 text-[#1f7a4d]" aria-hidden="true" />
            <span>{localize(RTI_DATA.proactiveTitle, language)}</span>
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {localize(RTI_DATA.proactiveSubtitle, language)}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {RTI_DATA.proactiveLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] no-underline transition-colors hover:border-[var(--color-gold)] hover:bg-[#FEF3C7]/40"
              >
                <span>{localize(link.label, language)}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
