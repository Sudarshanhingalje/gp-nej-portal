import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { LazySection } from '../components/common/LazySection';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { NewsTicker } from '../features/ticker/NewsTicker';
import { Hero } from '../features/home/Hero';
import { MottoMarquee } from '../features/home/MottoMarquee';
import { DignitariesSection } from '../features/home/DignitariesSection';
import { ServicesGrid } from '../features/home/ServicesGrid';

const WorksSection = lazy(() => import('../features/works/WorksSection').then((m) => ({ default: m.WorksSection })));
const SchemesSection = lazy(() => import('../features/schemes/SchemesSection').then((m) => ({ default: m.SchemesSection })));
const EventsSection = lazy(() => import('../features/events/EventsSection').then((m) => ({ default: m.EventsSection })));
const GallerySection = lazy(() => import('../features/gallery/GallerySection').then((m) => ({ default: m.GallerySection })));
const VillageIdentityTable = lazy(() => import('../features/about/VillageIdentityTable').then((m) => ({ default: m.VillageIdentityTable })));
const VillageMap = lazy(() => import('../features/about/VillageMap').then((m) => ({ default: m.VillageMap })));
const OfficialsSection = lazy(() => import('../features/officials/OfficialsSection').then((m) => ({ default: m.OfficialsSection })));
const SamruddhaAbhiyanVideo = lazy(() => import('../features/home/SamruddhaAbhiyanVideo').then((m) => ({ default: m.SamruddhaAbhiyanVideo })));
const NewsMediaSection = lazy(() => import('../features/newsMedia/NewsMediaSection').then((m) => ({ default: m.NewsMediaSection })));
const GovtLinksSection = lazy(() => import('../features/home/GovtLinksSection').then((m) => ({ default: m.GovtLinksSection })));
const EmergencyNumbers = lazy(() => import('../features/contact/EmergencyNumbers').then((m) => ({ default: m.EmergencyNumbers })));

export default function HomePage() {
  const { t } = useTranslation('home');

  return (
    <>
      <PageMeta title={t('pageTitle')} />

      <ErrorBoundary><NewsTicker /></ErrorBoundary>
      <ErrorBoundary><Hero /></ErrorBoundary>
      <ErrorBoundary><MottoMarquee /></ErrorBoundary>
      <ErrorBoundary><DignitariesSection /></ErrorBoundary>
      <ErrorBoundary><ServicesGrid /></ErrorBoundary>
      <ErrorBoundary><LazySection><WorksSection showViewAll /></LazySection></ErrorBoundary>
      <ErrorBoundary><LazySection><SchemesSection showViewAll /></LazySection></ErrorBoundary>
      <ErrorBoundary><LazySection><EventsSection showViewAll /></LazySection></ErrorBoundary>
      <ErrorBoundary><LazySection><GallerySection showViewAll /></LazySection></ErrorBoundary>

      <ErrorBoundary>
        <Section id="about-map">
          <SectionTitle title={t('aboutMapTitle')} to="/about" />
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VillageIdentityTable compact />
            </div>
            <div className="lg:col-span-5">
              <VillageMap compact />
            </div>
          </div>
        </Section>
      </ErrorBoundary>

      <ErrorBoundary><OfficialsSection showViewAll /></ErrorBoundary>
      <ErrorBoundary><LazySection><SamruddhaAbhiyanVideo /></LazySection></ErrorBoundary>
      <ErrorBoundary><LazySection><NewsMediaSection compact /></LazySection></ErrorBoundary>
      <ErrorBoundary><GovtLinksSection /></ErrorBoundary>
      <ErrorBoundary><EmergencyNumbers /></ErrorBoundary>
    </>
  );
}
