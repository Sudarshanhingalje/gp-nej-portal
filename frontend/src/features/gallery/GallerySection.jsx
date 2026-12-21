import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GALLERY_ALBUMS, GALLERY_CATEGORIES, GALLERY_YEARS } from '../../data/galleryAlbums';
import { formatDate, formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent } from '../../components/ui/dialog';
import { GalleryAlbumCard } from './GalleryAlbumCard';
import { GallerySlider } from './GallerySlider';

export function GallerySection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['gallery', 'home']);
  const language = useUiStore((s) => s.language);
  const [year, setYear] = useState(GALLERY_YEARS[0]);
  const [cat, setCat] = useState('all');
  const [selected, setSelected] = useState(null);

  const latestAlbums = useMemo(
    () => GALLERY_ALBUMS.filter((album) => album.year === GALLERY_YEARS[0]),
    []
  );

  const yearAlbums = useMemo(
    () => GALLERY_ALBUMS.filter((album) => album.year === year),
    [year]
  );

  const heroItems = useMemo(
    () =>
      yearAlbums.map((album) => ({
        src: album.photos[0].src,
        cap: album.title,
        sub: `${formatDate(album.date, language)} • ${localize(album.place, language)}`,
      })),
    [yearAlbums, language]
  );

  const filteredAlbums = useMemo(
    () => yearAlbums.filter((album) => cat === 'all' || album.category === cat),
    [yearAlbums, cat]
  );

  const modalItems = useMemo(() => {
    if (!selected) return [];
    const albumTitle = localize(selected.title, language);
    return selected.photos.map((photo) => ({
      src: photo.src,
      cap: photo.cap,
      sub: albumTitle,
    }));
  }, [selected, language]);

  const handleYearChange = (nextYear) => {
    setYear(nextYear);
    setCat('all');
  };

  return (
    <Section id="gallery">
      <SectionTitle
        title={t('home:galleryTitle')}
        subtitle={showViewAll ? undefined : t('gallery:galleryConsentNote')}
        as={asHeading}
        to={showViewAll ? '/gallery' : undefined}
        isSample={!showViewAll}
        illustration={{ src: '/images/sections/gallery-collage.png', alt: '' }}
      />

      {showViewAll ? (
        <div className="gp-marquee-wrapper overflow-hidden py-1">
          <div className="gp-gallery-marquee-track gap-4 pr-4">
            {[...latestAlbums, ...latestAlbums].map((album, idx) => (
              <div key={`${album.id}-${idx}`} className="w-[245px] shrink-0 sm:w-[265px]">
                <GalleryAlbumCard album={album} onSelect={setSelected} className="h-full" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div role="group" aria-label={t('gallery:selectYear')} className="mb-4 flex flex-wrap gap-2">
            {GALLERY_YEARS.map((y) => (
              <Button
                key={y}
                size="sm"
                variant={year === y ? 'primary' : 'outline'}
                onClick={() => handleYearChange(y)}
              >
                {formatNumber(y, language, { useGrouping: false })}
              </Button>
            ))}
          </div>

          <div className="max-w-3xl">
            <h3 className="mb-2.5 text-base font-bold text-[var(--color-primary)]">
              {t('gallery:yearHighlights', {
                year: formatNumber(year, language, { useGrouping: false }),
              })}
            </h3>
            <GallerySlider items={heroItems} />
          </div>

          <div className="mt-6 mb-4 space-y-2.5">
            <h3 className="text-base font-bold text-[var(--color-primary)]">
              {t('gallery:yearWorksHeading')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((c) => (
                <Button
                  key={c.id}
                  size="sm"
                  variant={cat === c.id ? 'primary' : 'outline'}
                  onClick={() => setCat(c.id)}
                >
                  {t(`gallery:${c.key}`)}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAlbums.map((album) => (
              <GalleryAlbumCard key={album.id} album={album} onSelect={setSelected} />
            ))}
          </div>
        </>
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          title={selected ? localize(selected.title, language) : ''}
          className="max-w-2xl"
        >
          {selected ? (
            <div className="space-y-3">
              <p className="text-xs text-[var(--color-text-muted)] sm:text-sm">
                {formatDate(selected.date, language)} • {localize(selected.place, language)} —{' '}
                {localize(selected.info, language)}
              </p>
              <GallerySlider items={modalItems} />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
