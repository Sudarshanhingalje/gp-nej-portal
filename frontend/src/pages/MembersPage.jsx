import { useTranslation } from 'react-i18next';
import { formatNumber } from '../lib/format';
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
import { useOfficials } from '../features/officials/useOfficials';

export default function MembersPage() {
  const { t } = useTranslation('officials');
  const language = useUiStore((s) => s.language);
  const { data } = useOfficials();
  const wards = data?.wards || [];

  return (
    <>
      <PageMeta title={t('membersPageTitle')} />
      <Section>
        <SectionTitle title={t('wardsHeading')} subtitle={t('wardsNote')} as="h1" />
        <Table>
          <TableHead>
            <TableHeaderCell>{t('wardLabel', { num: '' }).trim()}</TableHeaderCell>
            <TableHeaderCell>{t('memberLabel')}</TableHeaderCell>
          </TableHead>
          <TableBody>
            {wards.map((ward) => (
              <TableRow key={ward.wardNumber}>
                <TableCell className="font-semibold text-[var(--color-primary)]">
                  {t('wardLabel', { num: formatNumber(ward.wardNumber, language) })}
                </TableCell>
                <TableCell className="text-[var(--color-text-muted)]">
                  {localize(ward.memberName, language)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>
    </>
  );
}
