import { useTranslation } from 'react-i18next';
import { SANITATION_DATA } from '../data/facilitiesExtra';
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

export default function SanitationPage() {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <>
      <PageMeta title={t('sanitationPageTitle')} />
      <Section>
        <SectionTitle title={t('sanitationHeading')} as="h1" />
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
      </Section>
    </>
  );
}
