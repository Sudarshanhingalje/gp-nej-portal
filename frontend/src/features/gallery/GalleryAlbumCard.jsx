import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate, formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';

export function GalleryAlbumCard({ album, onSelect, className = '' }) {
  const { t } = useTranslation('gallery');
  const language = useUiStore((s) => s.language);
  const title = localize(album.title, language);
  const count = formatNumber(album.photos.length, language);

  return (
    <button
      type="button"
      onClick={() => onSelect(album)}
      className={`group flex w-full cursor-pointer flex-col rounded-2xl border border-[#E2E8F0] bg-white p-2.5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none ${className}`}
    >
      <div className="overflow-hidden rounded-xl bg-[#F1F5F9]">
        <img
          src={album.photos[0].src}
          alt={title}
          width={480}
          height={320}
          loading="lazy"
          draggable={false}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-2.5 pb-1">
        <p className="text-[11px] font-medium tracking-wide text-[#64748B]">
          {formatDate(album.date, language)}
        </p>
        <h3 className="mt-0.5 line-clamp-2 text-[15px] leading-snug font-bold text-[#0F172A]">
          {title}
        </h3>

        <div className="mt-auto pt-2.5">
          <div className="flex items-center justify-between rounded-lg bg-[#F1F5F9] px-3 py-2 text-xs font-semibold text-[#334155] transition-colors group-hover:bg-[#E2E8F0]">
            <span>{t('viewPhotos', { count })}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#475569]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </button>
  );
}
