import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { LayoutShell } from './LayoutShell';
import { ProtectedRoute } from '../features/admin/ProtectedRoute';

const NejUdyamPage = lazy(() => import('../pages/NejUdyamPage'));
const HomePage = lazy(() => import('../pages/HomePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const HistoryPage = lazy(() => import('../pages/HistoryPage'));
const CensusPage = lazy(() => import('../pages/CensusPage'));
const MapPage = lazy(() => import('../pages/MapPage'));
const PridePage = lazy(() => import('../pages/PridePage'));
const OfficialsPage = lazy(() => import('../pages/OfficialsPage'));
const TenurePage = lazy(() => import('../pages/TenurePage'));
const MembersPage = lazy(() => import('../pages/MembersPage'));
const StaffPage = lazy(() => import('../pages/StaffPage'));
const GramSabhaPage = lazy(() => import('../pages/GramSabhaPage'));
const FinancePage = lazy(() => import('../pages/FinancePage'));
const CommitteesPage = lazy(() => import('../pages/CommitteesPage'));
const CalendarPage = lazy(() => import('../pages/CalendarPage'));
const SamruddhaAbhiyanPage = lazy(() => import('../pages/SamruddhaAbhiyanPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const CertificateDetailPage = lazy(() => import('../pages/CertificateDetailPage'));
const TaxPaymentPage = lazy(() => import('../pages/TaxPaymentPage'));
const WaterConnectionPage = lazy(() => import('../pages/WaterConnectionPage'));
const FormsPage = lazy(() => import('../pages/FormsPage'));
const RtiPage = lazy(() => import('../pages/RtiPage'));
const SchemesPage = lazy(() => import('../pages/SchemesPage'));
const SchemeDetailPage = lazy(() => import('../pages/SchemeDetailPage'));
const SchoolsPage = lazy(() => import('../pages/SchoolsPage'));
const HealthPage = lazy(() => import('../pages/HealthPage'));
const WaterPage = lazy(() => import('../pages/WaterPage'));
const SanitationPage = lazy(() => import('../pages/SanitationPage'));
const TemplesPage = lazy(() => import('../pages/TemplesPage'));
const OtherFacilitiesPage = lazy(() => import('../pages/OtherFacilitiesPage'));
const FarmersPage = lazy(() => import('../pages/FarmersPage'));
const GalleryPage = lazy(() => import('../pages/GalleryPage'));
const NoticesPage = lazy(() => import('../pages/NoticesPage'));
const WorksPage = lazy(() => import('../pages/WorksPage'));
const WorkDetailPage = lazy(() => import('../pages/WorkDetailPage'));
const EventsPage = lazy(() => import('../pages/EventsPage'));
const NewsMediaPage = lazy(() => import('../pages/NewsMediaPage'));
const DigitalLibraryPage = lazy(() => import('../pages/DigitalLibraryPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const AdminLoginPage = lazy(() => import('../pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('../pages/AdminDashboardPage'));
const MaintenancePage = lazy(() => import('../pages/MaintenancePage'));
const ServerErrorPage = lazy(() => import('../pages/ServerErrorPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const router = createBrowserRouter([
  {
    element: <LayoutShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/history', element: <HistoryPage /> },
      { path: '/census', element: <CensusPage /> },
      { path: '/map', element: <MapPage /> },
      { path: '/pride', element: <PridePage /> },
      { path: '/gp/officials', element: <OfficialsPage /> },
      { path: '/gp/tenure', element: <TenurePage /> },
      { path: '/gp/members', element: <MembersPage /> },
      { path: '/gp/staff', element: <StaffPage /> },
      { path: '/gram-sabha', element: <GramSabhaPage /> },
      { path: '/gp/finance', element: <FinancePage /> },
      { path: '/gp/committees', element: <CommitteesPage /> },
      { path: '/gp/calendar', element: <CalendarPage /> },
      { path: '/samruddha-panchayat', element: <SamruddhaAbhiyanPage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/services/certificates/:type', element: <CertificateDetailPage /> },
      { path: '/services/tax', element: <TaxPaymentPage /> },
      { path: '/services/water-connection', element: <WaterConnectionPage /> },
      { path: '/services/forms', element: <FormsPage /> },
      { path: '/services/rti', element: <RtiPage /> },
      { path: '/schemes', element: <SchemesPage /> },
      { path: '/schemes/:id', element: <SchemeDetailPage /> },
      { path: '/facilities/schools', element: <SchoolsPage /> },
      { path: '/facilities/health', element: <HealthPage /> },
      { path: '/facilities/water', element: <WaterPage /> },
      { path: '/facilities/sanitation', element: <SanitationPage /> },
      { path: '/facilities/temples', element: <TemplesPage /> },
      { path: '/facilities/other', element: <OtherFacilitiesPage /> },
      { path: '/farmers', element: <FarmersPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/notices', element: <NoticesPage /> },
      { path: '/works', element: <WorksPage /> },
      { path: '/works/:id', element: <WorkDetailPage /> },
      { path: '/library', element: <DigitalLibraryPage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/news-media', element: <NewsMediaPage /> },
      { path: '/nej-udyam', element: <NejUdyamPage /> },
      { path: '/nej-udyam/business/:businessId', element: <NejUdyamPage /> },
      { path: '/nej-udyam/business/:businessId/product/:productId', element: <NejUdyamPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/admin/login', element: <AdminLoginPage /> },
      {
        path: '/admin/dashboard',
        element: (
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        ),
      },
      { path: '/maintenance', element: <MaintenancePage /> },
      { path: '/error', element: <ServerErrorPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

