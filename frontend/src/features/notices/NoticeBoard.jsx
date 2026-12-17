import { useMemo, useState } from 'react';
import { Calendar, ExternalLink, FileDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NOTICE_CATEGORIES, QUARTERLY_NOTICES } from '../../data/noticesQuarterly';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';

function downloadNoticePdf(item) {
  const esc = (s) => s.replace(/[^\x20-\x7E]/g, ' ').replace(/[()\\]/g, '\\$&').trim();
  const stream = `BT /F1 15 Tf 50 740 Td (Gram Panchayat Mauje Nej-Shivpuri - Notice) Tj 0 -28 Td /F1 12 Tf (${esc(item.refNo)}) Tj 0 -22 Td (${esc(item.title.en)}) Tj ET`;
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
  a.download = `${item.id}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function NoticeBoard({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [cat, setCat] = useState('all');

  const items = useMemo(
    () => QUARTERLY_NOTICES.filter((n) => cat === 'all' || n.category === cat),
    [cat]
  );

  return (
    <Section id="notices">
      <SectionTitle
        title={t('home:noticesTitle')}
        subtitle={
          isEn
            ? 'Quarterly updated Gram Sabha notices, Government Resolutions (GR), circulars, and public announcements.'
            : 'त्रैमासिक अद्ययावत होणाऱ्या ग्रामसभा नोटीस, इतिवृत्त, शासन निर्णय (GR), परिपत्रके, महासत्ता घोषणा व सार्वजनिक सूचना.'
        }
        as={asHeading}
        to={showViewAll ? '/notices' : undefined}
        isSample
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {NOTICE_CATEGORIES.map((c) => (
          <Button
            key={c.id}
            size="sm"
            variant={cat === c.id ? 'primary' : 'outline'}
            onClick={() => setCat(c.id)}
          >
            {localize(c.label, language)}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className="border border-[#E2E8F0] bg-white shadow-xs">
            <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{localize(item.quarter, language)}</Badge>
                  <span className="text-xs font-semibold text-[#64748B]">{item.refNo}</span>
                  <span className="flex items-center gap-1 text-xs text-[#64748B]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{formatDate(item.date, language)}</span>
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0F172A] sm:text-base">
                  {localize(item.title, language)}
                </h3>
                <p className="text-xs text-[#475569]">{localize(item.dept, language)}</p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => downloadNoticePdf(item)}>
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड'}</span>
                </Button>
                {item.portalUrl ? (
                  <a
                    href={item.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#EEF3FA] px-3 py-1.5 text-xs font-semibold text-[#012348] no-underline hover:bg-[#DCE6F5]"
                  >
                    <span>{isEn ? 'Govt Portal / GR' : 'शासन पोर्टल / GR'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
