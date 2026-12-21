import { lazy, Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MAINTENANCE_CONFIG } from '../config/maintenance.config';
import { OfflineBanner } from '../components/common/OfflineBanner';
import { SectionSkeleton } from '../components/common/Skeleton';
import { SmoothScroll } from '../components/common/SmoothScroll';
import { Header } from '../components/layout/Header';
import { Navbar } from '../components/layout/Navbar';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { Footer } from '../components/layout/Footer';
import { MarathiFaqBot } from '../components/common/MarathiFaqBot';

const MaintenancePage = lazy(() => import('../pages/MaintenancePage'));

const LoginDialog = lazy(() =>
  import('../features/admin/LoginDialog').then((m) => ({ default: m.LoginDialog }))
);

export function LayoutShell() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <SmoothScroll />
      <OfflineBanner />
      <Header />
      <Navbar onOpenLogin={() => setLoginOpen(true)} />
      <Breadcrumb />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<SectionSkeleton />}>
          {MAINTENANCE_CONFIG.enabled ? <MaintenancePage /> : <Outlet />}
        </Suspense>
      </main>

      <Footer />
      <MarathiFaqBot />
      {loginOpen ? (
        <Suspense fallback={null}>
          <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
        </Suspense>
      ) : null}
    </div>
  );
}
