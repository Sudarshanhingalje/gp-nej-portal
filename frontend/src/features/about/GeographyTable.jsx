import { useTranslation } from 'react-i18next';
import { GEOGRAPHY_EXTRA } from '../../data/facilitiesExtra';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/table';

export function GeographyTable() {
  const { t } = useTranslation('about');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold text-[var(--color-primary)]">{t('geographyHeading')}</h2>
      <Table>
        <TableHead>
          <TableHeaderCell>{t('particular')}</TableHeaderCell>
          <TableHeaderCell>{t('information')}</TableHeaderCell>
        </TableHead>
        <TableBody>
          {GEOGRAPHY_EXTRA.map((row) => (
            <TableRow key={row.key}>
              <TableCell className="font-semibold text-[var(--color-primary)]">
                {localize(row.label, language)}
              </TableCell>
              <TableCell>{localize(row.value, language)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
