import { useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FORMS_DATA } from '../../data/forms';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { EmptyState } from '../../components/common/EmptyState';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input, Select } from '../../components/ui/input';

export function FormsCenter() {
  const { t } = useTranslation(['services', 'common']);
  const language = useUiStore((s) => s.language);
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FORMS_DATA.filter((f) => {
      if (dept !== 'all' && f.dept !== dept) return false;
      if (!q) return true;
      return localize(f.name, language).toLowerCase().includes(q);
    });
  }, [search, dept, language]);

  return (
    <div className="service-detail-layout space-y-6">
      <div className="service-filter-panel flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('services:formsSearchPlaceholder')}
            aria-label={t('services:formsSearchPlaceholder')}
            className="pl-9"
          />
        </div>
        <Select value={dept} onChange={(e) => setDept(e.target.value)} className="sm:w-56" aria-label={t('services:deptAll')}>
          <option value="all">{t('services:deptAll')}</option>
          <option value="gp">{t('services:deptGp')}</option>
          <option value="water">{t('services:deptWater')}</option>
          <option value="tax">{t('services:deptTax')}</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="service-grid grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((form) => (
            <Card key={form.id} className="service-tile flex h-full flex-col justify-between rounded-2xl transition-all hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-md">
              <CardContent className="flex h-full flex-col items-start gap-3 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="sample">{t('common:sampleBadge')}</Badge>
                  <span className="text-xs font-semibold text-[var(--color-text-muted)]">{form.year}</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--color-primary)]">
                  {localize(form.name, language)}
                </h3>
                <p className="text-sm text-[var(--color-text)]">{localize(form.purpose, language)}</p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  <strong>{t('services:certDocs')}:</strong> {localize(form.docs, language)}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  <strong>{t('services:certAuthority')}:</strong> {localize(form.submitTo, language)}
                </p>
                <Button size="sm" variant="outline" onClick={() => window.print()} className="mt-auto min-h-11 w-full rounded-xl">
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{t('services:printTemplate')}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
