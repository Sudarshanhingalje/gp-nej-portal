import { ExternalLink, Sprout, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card, CardContent } from '../../components/ui/card';
import { localize } from '../../lib/localize';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { useUiStore } from '../../stores/uiStore';
import { WeatherWidget } from './WeatherWidget';

const FARMER_SCHEME_IDS = ['pmkisan', 'namo-shetkari', 'pmksy', 'nfsm', 'pmfby', 'gopinath-munde'];

export function FarmersSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['farmers', 'home', 'nav']);
  const language = useUiStore((s) => s.language);
  const farmerSchemes = SCHEMES_DETAIL_DATA.filter((scheme) => FARMER_SCHEME_IDS.includes(scheme.id));
  return (
    <Section id="farmers">
      <SectionTitle title={t('home:farmersTitle')} as={asHeading} to={showViewAll ? '/farmers' : undefined} />
      <div className="space-y-5">
        <WeatherWidget />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card><CardContent className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]"><Store className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true"/><h3>{t('farmers:marketTitle')}</h3></div>
            <p className="text-sm text-[var(--color-text-muted)]">{t('farmers:marketNote')}</p>
            <a href="https://www.msamb.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] underline"><span>{t('farmers:openMsamb')}</span><ExternalLink className="h-4 w-4" aria-hidden="true"/></a>
          </CardContent></Card>
          <Card><CardContent className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]"><Sprout className="h-5 w-5 text-[var(--color-success)]" aria-hidden="true"/><h3>{t('farmers:agriGuidanceTitle')}</h3></div>
            <p className="text-sm text-[var(--color-text-muted)]">{t('farmers:agriGuidanceDesc')}</p>
            <Link to="/schemes" className="text-sm font-semibold text-[var(--color-primary)] underline">{t('nav:schemes')}</Link>
          </CardContent></Card>
        </div>
        <div>
          <h2 className="mb-3 text-xl font-bold text-[var(--color-primary)]">{t('farmers:schemeListTitle')}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {farmerSchemes.map((scheme) => <Card key={scheme.id}>
              <CardContent className="space-y-2">
                <h3 className="text-base font-bold text-[var(--color-primary)]">{localize(scheme.name, language)}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">{localize(scheme.summary, language)}</p>
                <Link to={`/schemes/${scheme.id}`} className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--color-primary)] underline">{t('farmers:viewScheme')}</Link>
              </CardContent>
            </Card>)}
          </div>
        </div>
      </div>
    </Section>
  );
}
