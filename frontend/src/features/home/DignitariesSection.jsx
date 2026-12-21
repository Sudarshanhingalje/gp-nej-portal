import { useState } from 'react';
import { DIGNITARIES_HEADER, DIGNITARY_TIERS } from '../../data/dignitaries';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';

function DignitaryAvatar({ person, featured, language }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = localize(person.name, language);
  const isDemo = person.img?.includes('-demo') || imgFailed;
  const sizeClass = featured ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-20 w-20 sm:h-24 sm:w-24';

  return (
    <div
      className={`relative mx-auto -mt-1 mb-3 flex items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-[#EEF3FA] to-[#E2E8F0] ring-1 ring-[#E2E8F0] shadow-md ${sizeClass}`}
    >
      <span
        aria-hidden="true"
        className="text-2xl font-bold text-[#012348] sm:text-3xl"
      >
        {localize(person.initial, language)}
      </span>
      {!imgFailed ? (
        <img
          src={person.img}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : null}
      {isDemo ? (
        <span className="absolute inset-x-0 bottom-0 bg-[#012348]/80 py-0.5 text-[9px] font-bold tracking-wide text-white">
          {language === 'en' ? 'PHOTO SOON' : 'लवकरच'}
        </span>
      ) : null}
    </div>
  );
}

export function DignitariesSection() {
  const language = useUiStore((s) => s.language);

  return (
    <Section id="dignitaries">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold tracking-wider text-[var(--color-gold)] uppercase sm:text-sm">
          {localize(DIGNITARIES_HEADER.eyebrow, language)}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#1D4ED8] sm:text-3xl">
          {localize(DIGNITARIES_HEADER.title, language)}
        </h2>
        <p className="mx-auto mt-1.5 max-w-2xl text-sm text-[var(--color-text-muted)]">
          {localize(DIGNITARIES_HEADER.subtitle, language)}
        </p>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[var(--color-gold)]" />
      </div>

      <div className="space-y-6">
        {DIGNITARY_TIERS.map((tier, tierIdx) => {
          const isState = Boolean(tier.featured);
          const nameColor = isState ? 'text-[#2563EB]' : 'text-[#164E63]';
          const roleColor = isState ? 'text-[#012348]' : 'text-[#0E7490]';

          return (
            <div key={tier.id} className="relative text-center">
              {tierIdx > 0 ? (
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2 h-6 w-0.5 bg-[var(--color-border)]"
                />
              ) : null}
              <span className="mb-4 inline-block rounded-full bg-[var(--color-primary)] px-5 py-1 text-xs font-bold text-white shadow-xs sm:text-sm">
                {localize(tier.label, language)}
              </span>

              <div className="space-y-5">
                {tier.rows.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="flex flex-wrap items-stretch justify-center gap-3.5 sm:gap-5 lg:gap-6"
                  >
                    {row.map((person) => (
                      <article
                        key={person.id}
                        className="flex h-[188px] w-[148px] flex-col items-center justify-between overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-4px_rgba(37,99,235,0.32)] sm:h-[208px] sm:w-[168px] sm:p-3"
                      >
                        <DignitaryAvatar
                          person={person}
                          featured={isState}
                          language={language}
                        />
                        <div className="flex w-full flex-1 flex-col justify-center">
                          <h3 className={`text-[12.5px] leading-tight font-bold sm:text-[13.5px] ${nameColor}`}>
                            {localize(person.name, language)}
                          </h3>
                          <p className={`mt-0.5 text-[11px] leading-tight font-medium sm:text-[11.5px] ${roleColor}`}>
                            {localize(person.role, language)}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
