import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAMRUDDHA_ABHIYAN_DATA } from '../data/samruddhaAbhiyan';
import { formatNumber } from '../lib/format';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SamruddhaPillarsSection } from '../features/home/SamruddhaPillarsSection';

export default function SamruddhaAbhiyanPage() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const data = SAMRUDDHA_ABHIYAN_DATA;

  return (
    <>
      <PageMeta title={localize(data.pageTitle, language)} />

      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7E174E] via-[#4A153B] to-[#0B2D59] p-6 text-white shadow-xl sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-pink-400/20 blur-2xl"
          />
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wide text-[#FDE68A] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{localize(data.kicker, language)}</span>
              </span>
              <h1 className="mt-3 text-2xl leading-tight font-extrabold sm:text-4xl">
                {localize(data.title, language)}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                {localize(data.subtitle, language)}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={data.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#F43F5E] px-4 py-2 text-sm font-bold text-white no-underline shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Watch Campaign Video' : 'अभियान व्हिडिओ पहा'}</span>
                </a>
                <Link
                  to="/gp/finance"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-sm font-bold text-white no-underline backdrop-blur-xs hover:bg-white/20"
                >
                  <span>{isEn ? 'Financial Transparency' : 'आर्थिक पारदर्शकता'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 sm:w-auto">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-xs">
                <div className="text-2xl font-extrabold text-[#FDE047] sm:text-3xl">
                  {formatNumber(7, language)}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white/90">
                  {isEn ? 'Core Pillars' : 'मुख्य घटक'}
                </div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-xs">
                <div className="text-2xl font-extrabold text-[#6EE7B7] sm:text-3xl">
                  {formatNumber(11, language)}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white/90">
                  {isEn ? 'GP Committees' : 'कार्यरत समित्या'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <SamruddhaPillarsSection data={data} language={language} />

        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs font-medium text-amber-900 sm:text-sm">
          {localize(data.disclaimer, language)}
        </p>
      </Section>
    </>
  );
}
