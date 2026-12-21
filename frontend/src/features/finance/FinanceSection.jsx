import { CheckCircle2, Coins, FileDown, Landmark, Wallet } from 'lucide-react';
import {
  AUDIT_AND_WORKS_EXPENSE,
  FIFTEENTH_FC_ROWS,
  FINANCE_SUMMARY,
  TAX_COLLECTION_INFO,
} from '../../data/financeData';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/table';

const SUMMARY_ICONS = [Coins, Wallet, Landmark, CheckCircle2];

function downloadFinancePdf(title, amount) {
  const esc = (s) => s.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, '\\$&').trim();
  const stream = `BT /F1 15 Tf 50 740 Td (Gram Panchayat Mauje Nej-Shivpuri - Financial Transparency) Tj 0 -28 Td /F1 12 Tf (${esc(title)}) Tj 0 -22 Td (${esc(amount)}) Tj ET`;
  const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${stream.length} >> stream
${stream}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000400 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
470
%%EOF`;
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'gp-nej-finance-report.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function FinanceSection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FINANCE_SUMMARY.map((item, idx) => (
          <StatCard
            key={item.id}
            icon={SUMMARY_ICONS[idx]}
            value={localize(item.value, language)}
            label={localize(item.label, language)}
            accent={item.tone}
          />
        ))}
      </div>

      <Card className="border border-[#E2E8F0] bg-white shadow-xs">
        <CardContent className="space-y-3 p-4 sm:p-5">
          <h2 className="text-base font-extrabold text-[#012348] sm:text-lg">
            {isEn ? 'Grants Received vs Expenditure Overview (Visual)' : 'अंदाजपत्रक: प्राप्त अनुदान विरुद्ध झालेला खर्च (तुलनात्मक आलेख)'}
          </h2>
          <div className="space-y-3">
            {[
              { label: isEn ? '15th Finance Commission (Tied + Untied)' : '१५ वा वित्त आयोग (बांधील + अबांधील)', pct: 76, color: '#012348' },
              { label: isEn ? 'Gram Panchayat Own Fund (Tax Collection)' : 'ग्रामपंचायत स्वनिधी (घरपट्टी व पाणीपट्टी)', pct: 84, color: '#0E7490' },
              { label: isEn ? 'Development Works Expenditure' : 'विकासकामे व सार्वजनिक सुविधा खर्च', pct: 68, color: '#15803D' },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#334155]">
                  <span>{bar.label}</span>
                  <span>{bar.pct}%</span>
                </div>
                <svg viewBox="0 0 100 4" preserveAspectRatio="none" className="h-2.5 w-full rounded-full bg-[#E2E8F0]" aria-hidden="true">
                  <rect x="0" y="0" width={bar.pct} height="4" rx="2" fill={bar.color} />
                </svg>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
            {isEn
              ? '15th Finance Commission, Grants & Own Fund Accounts'
              : '१५ वा वित्त आयोग, अनुदान, जमा-खर्च व स्वनिधी विवरण'}
          </h2>
          <Badge variant="sample">{isEn ? 'Sample Data' : 'नमुना माहिती'}</Badge>
        </div>

        <Table>
          <TableHead>
            <TableHeaderCell>{isEn ? 'Fund / Grant Head' : 'निधी / अनुदान शीर्षक'}</TableHeaderCell>
            <TableHeaderCell>{isEn ? 'Received' : 'प्राप्त अनुदान'}</TableHeaderCell>
            <TableHeaderCell>{isEn ? 'Expenditure' : 'झालेला खर्च'}</TableHeaderCell>
            <TableHeaderCell>{isEn ? 'Balance' : 'शिल्लक निधी'}</TableHeaderCell>
          </TableHead>
          <TableBody>
            {FIFTEENTH_FC_ROWS.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-semibold text-[var(--color-primary)]">
                  {localize(row.head, language)}
                </TableCell>
                <TableCell>{localize(row.received, language)}</TableCell>
                <TableCell>{localize(row.spent, language)}</TableCell>
                <TableCell className="font-bold text-[#065F46]">
                  {localize(row.balance, language)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TAX_COLLECTION_INFO.map((tax) => (
          <Card key={tax.id} className="border border-[#E2E8F0] bg-white shadow-xs">
            <CardContent className="space-y-2 p-5">
              <h3 className="text-base font-extrabold text-[var(--color-primary)]">
                {localize(tax.title, language)}
              </h3>
              <p className="text-sm text-[#475569]">
                <strong>{isEn ? 'Annual Demand: ' : 'वार्षिक मागणी: '}</strong>
                {localize(tax.demand, language)}
              </p>
              <p className="text-sm font-bold text-[#065F46]">
                <strong>{isEn ? 'Collected: ' : 'झालेली वसुली: '}</strong>
                {localize(tax.collected, language)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-extrabold text-[var(--color-primary)] sm:text-xl">
          {isEn
            ? 'Annual Budget, Audit Reports & Development Works Expenditure'
            : 'वार्षिक अंदाजपत्रक, लेखापरीक्षण अहवाल व विकासकामे खर्च'}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {AUDIT_AND_WORKS_EXPENSE.map((rep) => (
            <Card key={rep.id} className="flex flex-col border border-[#E2E8F0] bg-white shadow-xs">
              <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                <div className="space-y-1.5">
                  <Badge variant="neutral">{localize(rep.category, language)}</Badge>
                  <h3 className="text-sm font-bold text-[#0F172A] sm:text-base">
                    {localize(rep.title, language)}
                  </h3>
                  <p className="text-xs font-semibold text-[#475569]">
                    {localize(rep.amount, language)}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => downloadFinancePdf(rep.title.en, rep.amount.en)}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड'}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
