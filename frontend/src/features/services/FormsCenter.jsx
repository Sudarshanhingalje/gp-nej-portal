import { useMemo, useState } from 'react';
import { ArrowDownToLine, ExternalLink, FileText, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FORMS_DATA } from '../../data/forms';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { EmptyState } from '../../components/common/EmptyState';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';

const PAGE_SIZE = 8;
const CATEGORIES = ['all', 'self', 'gp', 'water', 'tax', 'land'];

export function FormsCenter() {
  const { t, i18n } = useTranslation(['services', 'common']);
  const language = useUiStore((s) => s.language);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const filtered = useMemo(() => {
    const q = search.trim().toLocaleLowerCase();
    return FORMS_DATA.filter((form) => (category === 'all' || (form.category || form.dept) === category) &&
      (!q || [form.name, form.purpose].some((value) => localize(value, language).toLocaleLowerCase().includes(q))));
  }, [search, category, language]);
  const sizeLabel = (bytes) => new Intl.NumberFormat(i18n.language, { maximumFractionDigits: 1 }).format(bytes / 1024);

  return (
    <div className="service-detail-layout space-y-6">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4 sm:p-5">
        <p className="mb-1 text-sm font-bold text-[var(--color-primary)]">{t('services:formsIntroTitle')}</p>
        <p className="mb-0 text-sm leading-6 text-[var(--color-text-muted)]">{t('services:formsAvailabilityNote')}</p>
      </div>
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-sm sm:p-5">
        <label className="relative block">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" aria-hidden="true" />
          <Input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setVisibleCount(PAGE_SIZE); }} placeholder={t('services:formsSearchPlaceholder')} aria-label={t('services:formsSearchPlaceholder')} className="pl-10" />
        </label>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t('services:formsCategoryLabel')}>
          {CATEGORIES.map((key) => {
            const count = key === 'all' ? FORMS_DATA.length : FORMS_DATA.filter((form) => (form.category || form.dept) === key).length;
            return <button key={key} type="button" onClick={() => { setCategory(key); setVisibleCount(PAGE_SIZE); }} aria-pressed={category === key} className={category === key ? 'min-h-10 shrink-0 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white' : 'min-h-10 shrink-0 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]'}>
              {t('services:formsCategory.' + key)} <span className="ml-1 opacity-75">({count})</span>
            </button>;
          })}
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState /> : (
        <>
          <p className="mb-0 text-sm text-[var(--color-text-muted)]" aria-live="polite">{t('services:formsResults', { count: filtered.length })}</p>
          <div className="service-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(0, visibleCount).map((form) => (
              <Card key={form.id} className="service-tile h-full rounded-2xl transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
                <CardContent className="flex h-full flex-col items-start gap-2.5 p-4 sm:gap-3 sm:p-5">
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FEE2E2] px-2 py-0.5 text-[11px] font-extrabold text-[#B91C1C]">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        PDF{form.fileSizeBytes ? ` · ${sizeLabel(form.fileSizeBytes)} KB` : ''}
                      </span>
                    </span>
                    <Badge variant="neutral">{t('services:formsCategory.' + (form.category || form.dept))}</Badge>
                  </div>
                  <h2 className="mb-0 text-base font-bold leading-snug text-[var(--color-primary)] sm:text-lg">{localize(form.name, language)}</h2>
                  <p className="mb-0 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{localize(form.purpose, language)}</p>
                  <dl className="grid w-full gap-2 border-t border-[var(--color-border)] pt-3 text-xs leading-5 text-[var(--color-text-muted)]">
                    {form.fileUrl && <div className="flex flex-wrap items-baseline justify-between gap-x-3"><dt>{t('services:pdfFileInfo')}</dt><dd className="m-0 font-semibold text-[var(--color-text)]">PDF · {sizeLabel(form.fileSizeBytes)} KB · {t('services:pdfPages', { count: form.pages })}</dd></div>}
                    <div><dt className="inline font-semibold">{t('services:certDocs')}: </dt><dd className="inline">{localize(form.docs, language)}</dd></div>
                    <div><dt className="inline font-semibold">{t('services:certAuthority')}: </dt><dd className="inline">{localize(form.submitTo, language)}</dd></div>
                  </dl>
                  {form.fileUrl ? (
                    <a href={form.fileUrl} download className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white no-underline hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]">
                      {t('services:downloadPdf')} <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : form.portalUrl ? (
                    <a href={form.portalUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 text-sm font-bold text-white no-underline">{t('services:openOfficialResource')}<ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
                  ) : <p className="mt-auto mb-0 text-xs font-semibold text-[var(--color-text-muted)]">{t('services:formAvailableAtOffice')}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
          {visibleCount < filtered.length && <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="mx-auto block min-h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-2 text-sm font-bold text-[var(--color-primary)] hover:bg-[var(--color-surface-muted)]">{t('services:formsLoadMore')}</button>}
        </>
      )}
    </div>
  );
}