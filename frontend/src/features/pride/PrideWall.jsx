import { useState } from 'react';
import { localize } from '../../lib/localize';

export function PridePhoto({
  src,
  alt,
  shape = 'circle',
  sizeClass = 'h-14 w-14',
  placeholderBg = 'bg-[#F5DCE6]',
  textColor = 'text-[#7D194A]',
  language,
}) {
  const [failed, setFailed] = useState(false);
  const label = language === 'en' ? 'Photo' : 'फोटो';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ${
        shape === 'circle' ? 'rounded-full' : 'rounded-sm'
      } ${placeholderBg} ${sizeClass}`}
    >
      <span className={`text-xs font-bold ${textColor}`}>{label}</span>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : null}
    </div>
  );
}

export function GauravDalanWall({ sec, language }) {
  return (
    <section className="rounded-2xl border-2 border-[#7C2D12]/40 bg-[#4A151B] p-5 text-center shadow-md sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-wide text-[#FACC15] sm:text-3xl">
          {localize(sec.title, language)}
        </h2>
        <p className="mt-1.5 text-xs font-medium text-[#FDE68A]/90 sm:text-sm">
          {localize(sec.note, language)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sec.cards.map((card) => (
          <article key={card.id} className="flex flex-col items-center">
            <div className="w-full overflow-hidden rounded-sm border-[6px] border-[#C59B43] bg-[#FDF8EC] p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
              <PridePhoto
                src={card.img}
                alt={localize(card.title, language)}
                shape="rect"
                sizeClass="aspect-[16/10] w-full"
                placeholderBg="bg-[#FDF8EC]"
                textColor="text-[#78350F]"
                language={language}
              />
            </div>

            <div className="mt-2.5 w-[92%] rounded-sm border border-[#B48A36] bg-[#E9C46A] px-3 py-2 text-center shadow-sm">
              <h3 className="text-sm font-extrabold text-[#1E293B] sm:text-base">
                {localize(card.title, language)}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-[#451A03]">
                {localize(card.subtitle, language)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
