import { useState } from 'react';
import { ExternalLink, Sprout, Store, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { localize } from '../../lib/localize';
import { SCHEMES_DETAIL_DATA } from '../../data/schemes';
import { useUiStore } from '../../stores/uiStore';
import { WeatherWidget } from './WeatherWidget';
import { FacilityGalleryStrip } from '../facilities/FacilityGalleryStrip';

const FARMER_SCHEME_IDS = ['pmkisan', 'namo-shetkari', 'pmksy', 'nfsm', 'pmfby', 'gopinath-munde'];

export function FarmersSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['farmers', 'home', 'nav']);
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [season, setSeason] = useState('kharif');
  const farmerSchemes = SCHEMES_DETAIL_DATA.filter((scheme) => FARMER_SCHEME_IDS.includes(scheme.id));
  const cropNotes = season === 'kharif'
    ? (isEn ? 'Kharif (June–Oct): Sugarcane, Soybean, Groundnut & Vegetables — focus on drip irrigation and soil health card.' : 'खरीप हंगाम (जून–ऑक्टो): ऊस, सोयाबीन, भुईमूग व भाजीपाला — ठिबक सिंचन व माती परीक्षण अहवालानुसार खत व्यवस्थापन.')
    : (isEn ? 'Rabi (Nov–Mar): Wheat, Gram, Maize & Fodder Crops — timely irrigation and PMFBY crop insurance registration.' : 'रब्बी हंगाम (नोव्हें–मार्च): गहू, हरभरा, मका व चारा पिके — वेळेवर पाणी नियोजन व प्रधानमंत्री पिक विमा नोंदणी.');
  return (
    <Section id="farmers">
      <SectionTitle
        title={t('home:farmersTitle')}
        as={asHeading}
        to={showViewAll ? '/farmers' : undefined}
        illustration={{
          src: '/images/sections/farmers-banner.png',
          alt: '',
          className:
            'h-10 w-auto max-w-[200px] rounded object-contain sm:h-12 sm:max-w-[300px] lg:h-14 lg:max-w-[380px]',
        }}
      />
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
        <Card className="border-t-4 border-t-[#15803D] bg-[#F0FDF4]/60">
          <CardContent className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[#166534]">
                <Sun className="h-5 w-5" aria-hidden="true" />
                <h3>{isEn ? 'Seasonal Crop Advisory' : 'हंगामी पिक सल्ला व मार्गदर्शन'}</h3>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant={season === 'kharif' ? 'primary' : 'outline'} onClick={() => setSeason('kharif')}>
                  {isEn ? 'Kharif' : 'खरीप हंगाम'}
                </Button>
                <Button size="sm" variant={season === 'rabi' ? 'primary' : 'outline'} onClick={() => setSeason('rabi')}>
                  {isEn ? 'Rabi' : 'रब्बी हंगाम'}
                </Button>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#1E293B]">{cropNotes}</p>
          </CardContent>
        </Card>
        <FacilityGalleryStrip
          items={MEDIA_MANIFEST.agriculture}
          title={language === 'en' ? 'Agriculture Service Centres (Nej)' : 'शेती सेवा केंद्रे (नेज)'}
        />
      </div>
    </Section>
  );
}
