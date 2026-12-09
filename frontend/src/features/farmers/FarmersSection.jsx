import { ExternalLink, Sprout, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card, CardContent } from '../../components/ui/card';
import { WeatherWidget } from './WeatherWidget';

export function FarmersSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['farmers', 'home', 'nav']);

  return (
    <Section id="farmers">
      <SectionTitle
        title={t('home:farmersTitle')}
        as={asHeading}
        to={showViewAll ? '/farmers' : undefined}
      />

      <div className="space-y-5">
        <WeatherWidget />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
                <Store className="h-5 w-5 text-[var(--color-gold)]" aria-hidden="true" />
                <h3>{t('farmers:marketTitle')}</h3>
              </div>
              <p className="text-sm text-[var(--color-text-muted)]">{t('farmers:marketNote')}</p>
              <a
                href="https://www.msamb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] underline"
              >
                <span>{t('farmers:openMsamb')}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
                <Sprout className="h-5 w-5 text-[var(--color-success)]" aria-hidden="true" />
                <h3>{t('farmers:agriGuidanceTitle')}</h3>
              </div>
              <p className="text-sm text-[var(--color-text-muted)]">
                {t('farmers:agriGuidanceDesc')}
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <Link to="/schemes" className="text-[var(--color-primary)] underline">
                  {t('nav:schemes')}
                </Link>
                <Link to="/services/complaint" className="text-[var(--color-primary)] underline">
                  {t('nav:complaint')}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
