import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../config/mediaManifest';
import { OTHER_PUBLIC_FACILITIES } from '../data/facilitiesExtra';
import { FacilityGalleryStrip } from '../features/facilities/FacilityGalleryStrip';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../components/ui/table';

export default function OtherFacilitiesPage() {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('otherPageTitle')} />
      <Section>
        <SectionTitle
          title={t('otherHeading')}
          as="h1"
          illustration={{ src: '/images/sections/village-life.png', alt: '' }}
        />
        <Table>
          <TableHead>
            <TableHeaderCell>{t('facilityLabel')}</TableHeaderCell>
            <TableHeaderCell>{t('recordLabel')}</TableHeaderCell>
          </TableHead>
          <TableBody>
            {OTHER_PUBLIC_FACILITIES.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-semibold">{localize(row.name, language)}</TableCell>
                <TableCell>{localize(row.status, language)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <FacilityGalleryStrip items={MEDIA_MANIFEST.facilities.publicPlaces} />
      </Section>
    </>
  );
}
