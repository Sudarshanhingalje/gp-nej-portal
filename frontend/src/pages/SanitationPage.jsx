import { Recycle, ShieldCheck, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../config/mediaManifest';
import { SANITATION_DATA } from '../data/facilitiesExtra';
import { FacilityGalleryStrip } from '../features/facilities/FacilityGalleryStrip';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../components/ui/table';

export default function SanitationPage() {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('sanitationPageTitle')} />
      <Section>
        <SectionTitle
          title={t('sanitationHeading')}
          as="h1"
          illustration={{ src: '/images/illustrations/sanitation.png', alt: '' }}
        />
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Trash2, label: language === 'en' ? 'Waste Collection' : 'कचरा संकलन', value: language === 'en' ? 'Daily Ghanta Gadi' : 'नियमित घंटागाडी' },
            { icon: Recycle, label: language === 'en' ? 'Segregation' : 'ओला व सुका कचरा', value: language === 'en' ? 'Plastic-Free Village' : 'प्लास्टिकमुक्त गाव अभियान' },
            { icon: ShieldCheck, label: language === 'en' ? 'Public Hygiene' : 'स्वच्छता व आरोग्य', value: language === 'en' ? 'Drainage & Spraying' : 'गटार स्वच्छता व फवारणी' },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label} className="border-t-4 border-t-[#15803D] bg-[#F0FDF4]">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#15803D] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#166534]">{k.label}</div>
                    <div className="text-sm font-extrabold text-[#0F172A]">{k.value}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Table>
          <TableHead>
            <TableHeaderCell>{t('facilityLabel')}</TableHeaderCell>
            <TableHeaderCell>{t('recordLabel')}</TableHeaderCell>
          </TableHead>
          <TableBody>
            {SANITATION_DATA.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-semibold">{localize(row.item, language)}</TableCell>
                <TableCell>{localize(row.detail, language)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <FacilityGalleryStrip items={MEDIA_MANIFEST.facilities.sanitation} />
      </Section>
    </>
  );
}
