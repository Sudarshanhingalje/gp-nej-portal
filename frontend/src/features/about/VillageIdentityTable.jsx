import { useTranslation } from 'react-i18next';
import { VILLAGE_INFO } from '../../data/village';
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

const COMPACT_KEYS = new Set([
  'village',
  'gp',
  'established',
  'taluka',
  'district',
  'pincode',
  'censusCode',
  'lgdCode',
  'area',
  'postOffice',
]);

export function VillageIdentityTable({ rows = VILLAGE_INFO.rows, compact = false }) {
  const { t } = useTranslation('about');
  const language = useUiStore((s) => s.language);

  if (compact) {
    const compactRows = rows.filter((r) => COMPACT_KEYS.has(r.key));
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
        <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-5 sm:gap-y-2.5">
          {compactRows.map((row) => (
            <div key={row.key} className="min-w-0 border-b border-[#F1F5F9] pb-2 last:border-b-0">
              <dt className="text-[11px] font-semibold tracking-wide text-[#64748B]">
                {localize(row.label, language)}
              </dt>
              <dd className="m-0 mt-0.5 break-words text-xs font-bold text-[#0F172A] sm:text-sm">
                {localize(row.value, language)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <Table>
      <TableHead>
        <TableHeaderCell>{t('particular')}</TableHeaderCell>
        <TableHeaderCell>{t('information')}</TableHeaderCell>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.key}>
            <TableCell className="font-semibold text-[var(--color-primary)]">
              {localize(row.label, language)}
            </TableCell>
            <TableCell>{localize(row.value, language)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
