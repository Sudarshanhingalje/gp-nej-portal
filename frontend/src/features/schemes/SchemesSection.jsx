import { useMemo, useState } from 'react';
import { Award, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { EmptyState } from '../../components/common/EmptyState';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';
import { Input, Select } from '../../components/ui/input';

const SCHEME_AUDIENCE = {
  pmkisan: { mr: 'शेतकरी', en: 'Farmers' },
  'namo-shetkari': { mr: 'शेतकरी', en: 'Farmers' },
  pmksy: { mr: 'शेतकरी / सिंचन', en: 'Farmers / Irrigation' },
  nfsm: { mr: 'शेतकरी', en: 'Farmers' },
  pmfby: { mr: 'पिक विमा / शेतकरी', en: 'Crop Insurance' },
  'gopinath-munde': { mr: 'शेतकरी संरक्षण', en: 'Farmer Welfare' },
  'ladki-bahin': { mr: 'महिला सक्षमीकरण', en: 'Women' },
  'ujjwala-yojana': { mr: 'महिला / कुटुंब', en: 'Women / Households' },
};

export function SchemesSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['schemes', 'home']);
  const language = useUiStore((s) => s.language);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = SCHEMES_DETAIL_DATA.filter((s) => {
      if (level !== 'all' && s.level !== level) return false;
      if (!q) return true;
      return (
        localize(s.name, language).toLowerCase().includes(q) ||
        localize(s.dept, language).toLowerCase().includes(q)
      );
    });
    return showViewAll ? list.slice(0, 4) : list;
  }, [search, level, language, showViewAll]);

  return (
    <Section id="schemes">
      <SectionTitle
        title={t('home:schemesTitle')}
        subtitle={t('schemes:subtitle')}
        as={asHeading}
        to={showViewAll ? '/schemes' : undefined}
        illustration={{ src: '/images/illustrations/schemes.png', alt: '' }}
      />

      {!showViewAll ? (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" aria-hidden="true" />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('schemes:searchPlaceholder')}
              aria-label={t('schemes:searchPlaceholder')}
              className="pl-9"
            />
          </div>
          <Select value={level} onChange={(e) => setLevel(e.target.value)} className="sm:w-64" aria-label={t('schemes:filterAll')}>
            <option value="all">{t('schemes:filterAll')}</option>
            <option value="central">{t('schemes:filterCentral')}</option>
            <option value="state">{t('schemes:filterState')}</option>
            <option value="district">{t('schemes:filterDistrict')}</option>
          </Select>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((scheme) => (
            <Card key={scheme.id} className="border-t-4 border-t-[var(--color-primary)]">
              <CardContent className="flex items-start gap-3">
                <Award className="mt-1 h-6 w-6 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant={scheme.status === 'reference' ? 'neutral' : 'success'}>{t(scheme.status === 'reference' ? 'schemes:statusReference' : 'schemes:statusActive')}</Badge>
                      <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                        {localize(SCHEME_AUDIENCE[scheme.id] || { mr: 'ग्रामीण नागरिक', en: 'Rural Citizens' }, language)}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {localize(scheme.dept, language)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-primary)]">
                    {localize(scheme.name, language)}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {localize(scheme.summary, language)}
                  </p>
                  <Link
                    to={`/schemes/${scheme.id}`}
                    className="inline-block text-sm font-semibold text-[var(--color-primary)] underline"
                  >
                    {t('schemes:viewDetails')}
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}

