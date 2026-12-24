import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '../../config/site.config';

const ROUTE_LABEL_MAP = {
  '/about': 'aboutOverview',
  '/history': 'history',
  '/census': 'census',
  '/map': 'map',
  '/pride': 'pride',
  '/gp/officials': 'officials',
  '/gp/tenure': 'tenure',
  '/gp/members': 'members',
  '/gp/staff': 'staff',
  '/gram-sabha': 'gramSabha',
  '/gp/finance': 'finance',
  '/gp/committees': 'committees',
  '/gp/calendar': 'calendar',
  '/samruddha-panchayat': 'samruddhaAbhiyan',
  '/services': 'certificates',
  '/services/tax': 'taxes',
  '/services/water-connection': 'waterConnection',
  '/services/forms': 'forms',
  '/services/rti': 'rti',
  '/schemes': 'schemes',
  '/facilities/schools': 'schools',
  '/facilities/health': 'health',
  '/facilities/water': 'waterPower',
  '/facilities/sanitation': 'sanitation',
  '/facilities/temples': 'temples',
  '/facilities/other': 'otherFacilities',
  '/farmers': 'farmers',
  '/gallery': 'gallery',
  '/notices': 'notices',
  '/works': 'works',
  '/library': 'library',
  '/events': 'events',
  '/news-media': 'newsMedia',
  '/contact': 'contact',
  '/admin/login': 'adminLogin',
};

export function Breadcrumb({ customLabel }) {
  const { t } = useTranslation('nav');
  const { pathname } = useLocation();

  if (pathname === '/') return null;

  const key = ROUTE_LABEL_MAP[pathname];
  const fallbackKey = pathname.startsWith('/services/certificates/')
    ? 'certificates'
    : pathname.startsWith('/schemes/')
      ? 'schemes'
      : pathname.startsWith('/works/')
        ? 'works'
        : null;
  const currentLabel = customLabel || (key ? t(key) : fallbackKey ? t(fallbackKey) : pathname.replace('/', ''));

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t('home'),
        item: SITE_CONFIG.baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: currentLabel,
        item: `${SITE_CONFIG.baseUrl}${pathname}`,
      },
    ],
  };

  return (
    <nav
      aria-label={t('breadcrumbAria')}
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-2.5 text-sm"
    >
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <ol className="m-0 mx-auto flex w-full max-w-[1440px] list-none flex-wrap items-center gap-1.5 px-3 sm:px-6 lg:px-10">
        <li>
          <Link to="/" className="inline-flex items-center gap-1 font-medium text-[var(--color-primary)] hover:underline">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{t('home')}</span>
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4 text-[var(--color-text-muted)]" />
        </li>
        <li aria-current="page" className="font-semibold text-[var(--color-text)]">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
