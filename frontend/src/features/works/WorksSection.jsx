import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { EmptyState } from '../../components/common/EmptyState';
import { Skeleton } from '../../components/common/Skeleton';
import { Select } from '../../components/ui/input';
import { useWorks } from './useWorks';

const WORK_IMAGES = MEDIA_MANIFEST.works;

export function WorksSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['works', 'home', 'common', 'errors']);
  const language = useUiStore((s) => s.language);
  const storeWorks = usePortalStore((s) => s.works);
  const { isLoading, isError } = useWorks();
  const [statusFilter, setStatusFilter] = useState('all');

  const works = useMemo(() => {
    return storeWorks.filter((w) => statusFilter === 'all' || w.statusKey === statusFilter);
  }, [storeWorks, statusFilter]);

  return (
    <Section id="works" bg="surface">
      <SectionTitle
        title={t('home:worksTitle')}
        as={asHeading}
        to={showViewAll ? '/works' : undefined}
        illustration={{ src: '/images/sections/village-life.png', alt: '' }}
      />

      {!showViewAll ? (
        <div className="mb-4 max-w-xs">
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label={t('works:filterAll')}>
            <option value="all">{t('works:filterAll')}</option>
            <option value="ongoing">{t('works:filterOngoing')}</option>
            <option value="completed">{t('works:filterCompleted')}</option>
            <option value="proposed">{t('works:filterProposed')}</option>
          </Select>
        </div>
      ) : null}

      {isError ? (
        <p className="text-[var(--color-danger)]">{t('errors:queryError')}</p>
      ) : isLoading ? (
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-56 rounded-2xl" />
        </div>
      ) : works.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, idx) => {
            const title = localize(work.title, language);
            const imgSrc = work.image || WORK_IMAGES[idx % WORK_IMAGES.length];

            return (
              <Link
                key={work.id}
                to={`/works/${work.id}`}
                className="group flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-2 text-left no-underline shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#86EFAC] hover:shadow-md"
              >
                <div className="overflow-hidden rounded-xl bg-[#F1F5F9]">
                  <img
                    src={imgSrc}
                    alt={title}
                    width={480}
                    height={300}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/slide-village-gate.jpg';
                    }}
                    className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:h-44"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1.5 pt-2 pb-1">
                  <p className="text-[11px] font-medium text-[#64748B]">
                    {localize(work.ward, language)} • {localize(work.status, language)}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 text-sm leading-snug font-bold text-[#0F172A]">
                    {title}
                  </h3>

                  <div className="mt-auto pt-2">
                    <div className="flex items-center justify-between rounded-lg bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold text-[#334155] transition-colors group-hover:bg-[#15803D] group-hover:text-white">
                      <span>{t('common:viewDetails')}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#475569] transition-colors group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Section>
  );
}
