import { useTranslation } from 'react-i18next';
import { HEALTH_FACILITIES_DATA, INFRASTRUCTURE_DATA } from '../../data/facilities';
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

export function FacilityRecordTable({ title, rows }) {
  const { t } = useTranslation('facilities');
  const language = useUiStore((s) => s.language);

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-[var(--color-primary)]">{title}</h3>
      <Table>
        <TableHead>
          <TableHeaderCell>{t('facilityLabel')}</TableHeaderCell>
          <TableHeaderCell>{t('recordLabel')}</TableHeaderCell>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-semibold">{localize(row.item, language)}</TableCell>
              <TableCell>{localize(row.record, language)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function HealthTable() {
  const { t } = useTranslation('facilities');
  return <FacilityRecordTable title={t('healthHeading')} rows={HEALTH_FACILITIES_DATA} />;
}

export function InfrastructureTable() {
  const { t } = useTranslation('facilities');
  return <FacilityRecordTable title={t('waterHeading')} rows={INFRASTRUCTURE_DATA} />;
}
