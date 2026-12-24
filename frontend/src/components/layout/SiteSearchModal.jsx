import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Dialog, DialogContent } from '../ui/dialog';
import { Input } from '../ui/input';
import { CERTIFICATES_DATA } from '../../data/certificates';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { localize } from '../../lib/localize';

const STATIC_ROUTES = [
  { to: '/about', ns: 'nav', key: 'aboutOverview' },
  { to: '/history', ns: 'nav', key: 'history' },
  { to: '/census', ns: 'nav', key: 'census' },
  { to: '/map', ns: 'nav', key: 'map' },
  { to: '/pride', ns: 'nav', key: 'pride' },
  { to: '/gp/officials', ns: 'nav', key: 'officials' },
  { to: '/gp/tenure', ns: 'nav', key: 'tenure' },
  { to: '/gp/members', ns: 'nav', key: 'members' },
  { to: '/gp/finance', ns: 'nav', key: 'finance' },
  { to: '/gp/committees', ns: 'nav', key: 'committees' },
  { to: '/gp/calendar', ns: 'nav', key: 'calendar' },
  { to: '/samruddha-panchayat', ns: 'nav', key: 'samruddhaAbhiyan' },
  { to: '/services/tax', ns: 'nav', key: 'taxes' },
  { to: '/services/water-connection', ns: 'nav', key: 'waterConnection' },
  { to: '/services/forms', ns: 'nav', key: 'forms' },
  { to: '/services/rti', ns: 'nav', key: 'rti' },
  { to: '/farmers', ns: 'nav', key: 'farmers' },
  { to: '/gallery', ns: 'nav', key: 'gallery' },
  { to: '/works', ns: 'nav', key: 'works' },
  { to: '/library', ns: 'nav', key: 'library' },
  { to: '/notices', ns: 'nav', key: 'notices' },
];

export function SiteSearchModal({ open, onOpenChange }) {
  const { t } = useTranslation(['common', 'nav']);
  const language = useUiStore((s) => s.language);
  const notices = usePortalStore((s) => s.notices);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const entries = [
      ...STATIC_ROUTES.map((r) => ({ label: t(`${r.ns}:${r.key}`), to: r.to, tag: t('nav:home') })),
      ...CERTIFICATES_DATA.map((c) => ({
        label: localize(c.title, language),
        to: `/services/certificates/${c.id}`,
        tag: t('nav:certificates'),
      })),
      ...SCHEMES_DETAIL_DATA.map((s) => ({
        label: localize(s.name, language),
        to: `/schemes/${s.id}`,
        tag: t('nav:schemes'),
      })),
      ...notices
        .filter((n) => !n.archived)
        .map((n) => ({
          label: localize(n.title, language),
          to: '/notices',
          tag: t('nav:notices'),
        })),
    ];
    if (!q) return entries.slice(0, 8);
    return entries.filter((e) => e.label.toLowerCase().includes(q)).slice(0, 12);
  }, [query, language, notices, t]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t('nav:siteSearch')}>
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('common:searchPlaceholder')}
              aria-label={t('nav:siteSearch')}
              className="pl-9"
              autoFocus
            />
          </div>

          {results.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">{t('common:searchNoResults')}</p>
          ) : (
            <ul className="max-h-72 space-y-1 overflow-y-auto p-0 list-none">
              {results.map((item, idx) => (
                <li key={`${item.to}-${idx}`}>
                  <Link
                    to={item.to}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium text-[var(--color-text)] no-underline hover:bg-[#F59E0B] hover:text-white"
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="shrink-0 rounded bg-black/10 px-2 py-0.5 text-xs">
                      {item.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
