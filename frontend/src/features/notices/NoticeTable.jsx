import { FileDown, Pin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/table';

const CATEGORY_KEY = {
  notice: 'tabNotice',
  circular: 'tabCircular',
  form: 'tabForm',
};

export function NoticeTable({ items, onSampleDownload }) {
  const { t } = useTranslation(['notices', 'common']);
  const language = useUiStore((s) => s.language);

  return (
    <Table>
      <TableHead>
        <TableHeaderCell>{t('notices:colDate')}</TableHeaderCell>
        <TableHeaderCell>{t('notices:colSubject')}</TableHeaderCell>
        <TableHeaderCell>{t('notices:colType')}</TableHeaderCell>
        <TableHeaderCell className="text-right">{t('notices:colAction')}</TableHeaderCell>
      </TableHead>
      <TableBody>
        {items.map((item) => {
          const titleText = localize(item.title, language);

          return (
            <TableRow key={item.id}>
              <TableCell className="whitespace-nowrap text-sm font-medium">
                <div>{formatDate(item.date, language)}</div>
                {item.expiryDate ? (
                  <div className="text-xs text-[var(--color-text-muted)]">
                    → {formatDate(item.expiryDate, language)}
                  </div>
                ) : null}
              </TableCell>
              <TableCell>
                <div className="font-semibold text-[var(--color-text)]">{titleText}</div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                  <span>{item.referenceNo}</span>
                  {item.department ? <span>• {localize(item.department, language)}</span> : null}
                  {item.pinned ? (
                    <Badge variant="primary">
                      <Pin className="h-3 w-3" aria-hidden="true" />
                      <span>{t('notices:pinnedLabel')}</span>
                    </Badge>
                  ) : null}
                  {item.urgent ? <Badge variant="danger">{t('notices:urgentLabel')}</Badge> : null}
                  {item.isSample ? <Badge variant="sample">{t('common:sampleBadge')}</Badge> : null}
                </div>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Badge variant="neutral">{t(`notices:${CATEGORY_KEY[item.category]}`)}</Badge>
              </TableCell>
              <TableCell className="text-right whitespace-nowrap">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onSampleDownload(item)}
                  aria-label={`${t('common:downloadPdf')} - ${titleText}`}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{t('common:downloadPdf')}</span>
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
