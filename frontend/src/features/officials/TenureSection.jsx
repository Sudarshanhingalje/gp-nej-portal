import { useMemo, useState } from 'react';
import { Calendar, Search, UserCheck } from 'lucide-react';
import { SARPANCH_TENURE } from '../../data/tenureSarpanch';
import { UPASARPANCH_TENURE } from '../../data/tenureUpasarpanch';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';

export function TenureSection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [tab, setTab] = useState('sarpanch');
  const [query, setQuery] = useState('');

  const list = tab === 'sarpanch' ? SARPANCH_TENURE : UPASARPANCH_TENURE;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        localize(item.name, language).toLowerCase().includes(q) ||
        localize(item.period, language).toLowerCase().includes(q) ||
        String(item.no).includes(q)
    );
  }, [list, query, language]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={tab === 'sarpanch' ? 'primary' : 'outline'}
            onClick={() => setTab('sarpanch')}
          >
            {isEn
              ? `Sarpanch Tenure (${SARPANCH_TENURE.length})`
              : `सरपंच कार्यकीर्द (${formatNumber(SARPANCH_TENURE.length, language)})`}
          </Button>
          <Button
            size="sm"
            variant={tab === 'upasarpanch' ? 'primary' : 'outline'}
            onClick={() => setTab('upasarpanch')}
          >
            {isEn
              ? `Upasarpanch Tenure (${UPASARPANCH_TENURE.length})`
              : `उपसरपंच कार्यकीर्द (${formatNumber(UPASARPANCH_TENURE.length, language)})`}
          </Button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? 'Search name or year...' : 'नाव किंवा वर्ष शोधा...'}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Card
            key={`${tab}-${item.no}`}
            className="border border-[#E2E8F0] bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <CardContent className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="primary">
                  #{formatNumber(item.no, language)}
                </Badge>
                <span className="flex items-center gap-1 text-xs font-semibold text-[#475569]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{localize(item.period, language)}</span>
                </span>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#0F172A] sm:text-base">
                    {localize(item.name, language)}
                  </h2>
                  {item.note ? (
                    <span className="mt-1 inline-block rounded bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#92400E]">
                      {localize(item.note, language)}
                    </span>
                  ) : null}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
