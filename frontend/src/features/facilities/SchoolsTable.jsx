import { useTranslation } from 'react-i18next';
import { SCHOOLS_DATA } from '../../data/facilities';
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

export function SchoolsTable({ schools = SCHOOLS_DATA }) {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-[var(--color-primary)]">{t('schoolsHeading')}</h3>
      <Table>
        <TableHead>
          <TableHeaderCell>{t('schoolName')}</TableHeaderCell>
          <TableHeaderCell>{t('management')}</TableHeaderCell>
          <TableHeaderCell>{t('verificationStatus')}</TableHeaderCell>
        </TableHead>
        <TableBody>
          {schools.map((school) => (
            <TableRow key={school.id}>
              <TableCell className="font-semibold">{localize(school.name, language)}</TableCell>
              <TableCell>{localize(school.management, language)}</TableCell>
              <TableCell className="text-sm text-[var(--color-text-muted)]">
                {localize(school.status, language)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="text-sm text-[var(--color-text-muted)]">{t('schoolsNote')}</p>
    </div>
  );
}
