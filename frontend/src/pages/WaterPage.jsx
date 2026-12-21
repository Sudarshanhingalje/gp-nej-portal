import { Droplets, Lightbulb, Waves } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { WaterPowerFlow } from '../features/facilities/WaterPowerFlow';

export default function WaterPage() {
  const { t } = useTranslation('facilities');
  const isEn = useUiStore((s) => s.language) === 'en';
  const kpis = [
    { icon: Droplets, label: isEn ? 'Water Supply' : 'नळ पाणीपुरवठा', value: isEn ? 'Ward-wise Schedule' : 'प्रभागनिहाय वेळापत्रक' },
    { icon: Waves, label: isEn ? 'Storage & Sources' : 'टाक्या व जलस्रोत', value: isEn ? 'Overhead Tanks & Wells' : 'उंच टाकी, विहिरी व हातपंप' },
    { icon: Lightbulb, label: isEn ? 'Streetlights' : 'सौर व LED पथदिवे', value: isEn ? 'Main Roads & Chowks' : 'मुख्य चौक व रस्ते' },
  ];

  return (
    <>
      <PageMeta title={t('waterPageTitle')} />
      <Section>
        <SectionTitle
          title={t('waterHeading')}
          as="h1"
          illustration={{ src: '/images/illustrations/water-power.png', alt: '' }}
        />
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label} className="border-t-4 border-t-[#0E7490] bg-[#EEF8FB]">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#012348] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0E7490]">{k.label}</div>
                    <div className="text-sm font-extrabold text-[#012348]">{k.value}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <WaterPowerFlow />
      </Section>
    </>
  );
}
