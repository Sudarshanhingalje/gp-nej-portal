import { Award, GraduationCap, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRIDE_DISCLAIMER, PRIDE_SECTIONS } from '../../data/galleryPride';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { GauravDalanWall, PridePhoto } from './PrideWall';

const SECTION_ICONS = {
  soldiers: Shield,
  students: GraduationCap,
  personalities: Award,
  gauravDalan: Award,
};

function SpotlightSection({ sec, language }) {
  const [featured, ...rest] = sec.cards;
  const isPlum = sec.accent === 'plum';

  const wrapperBg = isPlum ? 'bg-[#FDF2F5] border-[#F3D5E0]' : 'bg-[#F4F7F4] border-[#DCE6DC]';
  const titleColor = isPlum ? 'text-[#7D194A]' : 'text-[#1E4620]';
  const bannerBg = isPlum ? 'bg-[#7E174E]' : 'bg-[#214E34]';
  const circleBg = isPlum ? 'bg-[#F5DCE6]' : 'bg-[#DCECE0]';
  const circleText = isPlum ? 'text-[#7D194A]' : 'text-[#1E4620]';
  const Icon = SECTION_ICONS[sec.id] || Award;

  return (
    <section className={`rounded-2xl border p-4 sm:p-7 ${wrapperBg}`}>
      <div className="mb-5">
        <div className={`flex items-center gap-2 ${titleColor}`}>
          <Icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
          <h2 className="text-xl font-extrabold sm:text-2xl">{localize(sec.title, language)}</h2>
        </div>
        <p className="mt-1 text-xs font-medium text-[#475569] sm:text-sm">
          {localize(sec.note, language)}
        </p>
      </div>

      {featured ? (
        <div
          className={`flex flex-col items-center gap-5 rounded-2xl rounded-tl-[2.75rem] p-5 text-white shadow-md sm:flex-row sm:gap-7 sm:rounded-tl-[3.5rem] sm:p-7 ${bannerBg}`}
        >
          <PridePhoto
            src={featured.img}
            alt={localize(featured.title, language)}
            shape="circle"
            sizeClass="h-24 w-24 sm:h-32 sm:w-32 ring-4 ring-white/25"
            placeholderBg={circleBg}
            textColor={circleText}
            language={language}
          />
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {localize(featured.title, language)}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-white/90 sm:text-base">
              {localize(featured.subtitle, language)}
            </p>
            {sec.featuredQuote ? (
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
                {localize(sec.featuredQuote, language)}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((card) => (
          <div
            key={card.id}
            className="flex items-center gap-3.5 rounded-2xl border border-black/5 bg-white p-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-4"
          >
            <PridePhoto
              src={card.img}
              alt={localize(card.title, language)}
              shape="circle"
              sizeClass="h-14 w-14 sm:h-16 sm:w-16"
              placeholderBg={circleBg}
              textColor={circleText}
              language={language}
            />
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-[#0F172A] sm:text-base">
                {localize(card.title, language)}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#475569] sm:text-sm">
                {localize(card.subtitle, language)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ScholarSection({ sec, language }) {
  const Icon = SECTION_ICONS[sec.id] || GraduationCap;

  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFC] to-[#EEF3FA]/70 p-4 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#012348]">
          <Icon className="h-5 w-5 shrink-0 text-[#D97706] sm:h-6 sm:w-6" aria-hidden="true" />
          <h2 className="text-xl font-extrabold sm:text-2xl">{localize(sec.title, language)}</h2>
        </div>
        <span className="text-xs font-medium text-[#475569]">{localize(sec.note, language)}</span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {sec.cards.map((card) => (
          <div
            key={card.id}
            className="flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#D97706] hover:shadow-md"
          >
            <PridePhoto
              src={card.img}
              alt={localize(card.title, language)}
              shape="circle"
              sizeClass="h-14 w-14 ring-2 ring-[#FDE68A]"
              placeholderBg="bg-[#FEF3C7]"
              textColor="text-[#92400E]"
              language={language}
            />
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-[#012348] sm:text-base">
                {localize(card.title, language)}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#64748B]">
                {localize(card.subtitle, language)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PrideSection() {
  const { t } = useTranslation('gallery');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-8">
      <p className="text-base text-[var(--color-text-muted)]">{t('prideSubtitle')}</p>

      {PRIDE_SECTIONS.map((sec) => {
        if (sec.style === 'galleryWall') {
          return <GauravDalanWall key={sec.id} sec={sec} language={language} />;
        }
        if (sec.style === 'scholar') {
          return <ScholarSection key={sec.id} sec={sec} language={language} />;
        }
        return <SpotlightSection key={sec.id} sec={sec} language={language} />;
      })}

      <p className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs font-medium text-amber-900 sm:text-sm">
        {localize(PRIDE_DISCLAIMER, language)}
      </p>
    </div>
  );
}

export default PrideSection;
