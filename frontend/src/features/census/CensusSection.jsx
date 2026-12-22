import { useTranslation } from 'react-i18next';
import { CENSUS_2011 } from '../../data/census';
import { formatNumber, formatPercent } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/table';
import { CensusChart } from './CensusChart';

export function CensusSection({ asHeading = 'h2' }) {
  const { t } = useTranslation(['census', 'home']);
  const language = useUiStore((s) => s.language);

  const renderValue = (row) => {
    if (row.type === 'percent') {
      return `${formatPercent(row.value, language, 2)}%`;
    }
    if (row.type === 'sexRatio') {
      return t('census:perThousand', { count: formatNumber(row.value, language) });
    }
    return formatNumber(row.value, language);
  };

  return (
    <Section id="census" bg="surface">
      <SectionTitle
        title={t('home:censusTitle')}
        as={asHeading}
        to={asHeading === 'h2' ? '/census' : undefined}
        illustration={{ src: '/images/sections/villagers-group.png', alt: '' }}
      />
      <CensusChart />
      <div className="mt-6">
        <Table>
          <TableHead>
            <TableHeaderCell>{t('census:indicator')}</TableHeaderCell>
            <TableHeaderCell>{t('census:value')}</TableHeaderCell>
          </TableHead>
          <TableBody>
            {CENSUS_2011.rows.map((row) => (
              <TableRow key={row.key}>
                <TableCell className="font-semibold text-[var(--color-primary)]">
                  {localize(row.label, language)}
                </TableCell>
                <TableCell className="font-bold">{renderValue(row)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="mt-3 rounded border-l-4 border-[var(--color-gold)] bg-[var(--color-surface-muted)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)]">
        {t('census:note')}
      </p>
    </Section>
  );
}
