import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { GallerySection } from '../features/gallery/GallerySection';

export default function GalleryPage() {
  const { t } = useTranslation('gallery');

  return (
    <>
      <PageMeta title={t('galleryPageTitle')} />
      <GallerySection asHeading="h1" />
    </>
  );
}
