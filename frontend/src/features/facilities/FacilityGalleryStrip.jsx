import { useState } from 'react';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

function FacilityPhotoCard({ item, language }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  const alt = localize(item.alt, language);
  return (
    <figure className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xs">
      <img
        src={item.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setHidden(true)}
        className="aspect-[16/10] w-full object-cover"
      />
      <figcaption className="px-3 py-2 text-xs font-semibold text-[var(--color-primary)]">
        {alt}
      </figcaption>
    </figure>
  );
}

export function FacilityGalleryStrip({ items = [], title }) {
  const language = useUiStore((s) => s.language);
  if (!items.length) return null;

  return (
    <div className="mt-6 space-y-3">
      {title ? (
        <h4 className="text-base font-bold text-[var(--color-primary)]">{title}</h4>
      ) : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <FacilityPhotoCard key={item.id} item={item} language={language} />
        ))}
      </div>
    </div>
  );
}
