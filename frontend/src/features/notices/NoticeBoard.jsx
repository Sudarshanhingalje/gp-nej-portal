import { useEffect, useMemo, useState } from 'react';
import { BellRing, CalendarDays, ExternalLink, FileDown, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import {
  isBackupReminderWindow,
  NOTICE_CATEGORIES,
  QUARTERLY_NOTICES,
  splitNoticesByLifecycle,
} from '../../data/noticesQuarterly';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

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

function downloadBackupJson(backup, fy) {
  const payload = {
    financialYear: fy.label.en,
    exportedAt: new Date().toISOString(),
    count: backup.length,
    notices: backup,
  };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = `gp-nej-notices-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PushPin3D() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="h-8 w-8 -rotate-12 drop-shadow-[0_4px_5px_rgba(0,0,0,0.45)]"
    >
      <path d="M18 24 L18 34" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="18" cy="21" rx="9" ry="4" fill="#B91C1C" />
      <rect x="13.5" y="10" width="9" height="10" rx="2" fill="#DC2626" />
      <ellipse cx="18" cy="9" rx="10" ry="4.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1" />
      <ellipse cx="15.5" cy="8" rx="3.5" ry="1.4" fill="#FEE2E2" opacity="0.65" />
    </svg>
  );
}

export function NoticeBoard({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation('home');
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [cat, setCat] = useState('all');
  const [showBackupToast, setShowBackupToast] = useState(false);

  const { active, backup, fy } = useMemo(
    () => splitNoticesByLifecycle(QUARTERLY_NOTICES),
    []
  );

  useEffect(() => {
    const now = new Date();
    if (!isBackupReminderWindow(now)) return;
    const todayKey = `gpnej_notice_backup_toast_${now.toISOString().slice(0, 10)}`;
    try {
      if (window.localStorage.getItem(todayKey)) return;
      window.localStorage.setItem(todayKey, '1');
      setShowBackupToast(true);
    } catch {
      setShowBackupToast(true);
    }
  }, []);

  const items = useMemo(
    () => active.filter((n) => cat === 'all' || n.category === cat),
    [active, cat]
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
        illustration={{ src: '/images/sections/notices-board.svg', alt: '' }}
      />

      <div className="relative overflow-hidden rounded-[1.5rem] border-[6px] border-[#0A2547] bg-gradient-to-br from-[#0B2D59] via-[#103A6E] to-[#134074] p-3.5 shadow-[0_18px_40px_rgba(1,35,72,0.28)] sm:p-5 lg:p-6">
        <span
          className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#93C5FD_0.7px,transparent_0.7px)] [background-size:11px_11px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-3.5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FDE68A]">
            {isEn ? 'Village notice board' : 'ग्रामपंचायत सूचना फलक'}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={isEn ? 'Filter notices' : 'सूचना प्रकार निवडा'}>
            {NOTICE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm ${
                  cat === c.id
                    ? 'border-[#F59E0B] bg-[#F59E0B] text-[#012348] shadow-sm'
                    : 'border-white/30 bg-white/10 text-white hover:border-white/70 hover:bg-white/20'
                }`}
              >
                {localize(c.label, language)}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 space-y-3.5 pt-2">
          {items.length === 0 ? (
            <p className="rounded-xl border border-white/20 bg-white/10 px-4 py-4 text-center text-sm font-semibold text-white">
              {isEn
                ? 'No active notices in this category. Older notices are available in the backup below.'
                : 'या प्रकारात सध्या सक्रिय सूचना नाहीत. मागील सूचना खालील बॅकअप विभागात उपलब्ध आहेत.'}
            </p>
          ) : (
            items.map((item, idx) => (
              <article
                key={item.id}
                className="relative flex flex-col gap-3 rounded-xl border border-[#DBEAFE] bg-[#FFFEFA] px-4 pt-5 pb-3.5 shadow-[0_6px_16px_rgba(1,22,52,0.28)] sm:px-5 md:flex-row md:items-center md:justify-between md:gap-5 md:py-4"
              >
                <span className="pointer-events-none absolute -top-3.5 -left-2.5 z-10" aria-hidden="true">
                  <PushPin3D />
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {idx === 0 ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#166534] ring-1 ring-[#86EFAC]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#16A34A]" aria-hidden="true" />
                        <span>{isEn ? 'Latest' : 'ताजी सूचना'}</span>
                      </span>
                    ) : null}
                    <Badge variant="primary">{localize(item.quarter, language)}</Badge>
                    <span className="text-xs font-bold text-[#334155]">{item.refNo}</span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FEFCE8] px-2.5 py-0.5 text-xs font-bold text-[#92400E]">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                      <span>{formatDate(item.date, language)}</span>
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold leading-snug text-[#2563EB] sm:text-base">
                    {localize(item.title, language)}
                  </h3>
                  <p className="text-xs font-medium text-[#475569]">{localize(item.dept, language)}</p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3 md:border-t-0 md:pt-0">
                  {item.pdfUrl ? (
                    <a
                      href={`${MEDIA_MANIFEST.documents.noticesDir}/${item.pdfUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs font-extrabold text-white no-underline shadow-sm hover:bg-[#B91C1C]"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड'}</span>
                    </a>
                  ) : (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => downloadNoticePdf(item)}
                      className="!bg-[#DC2626] !text-white hover:!bg-[#B91C1C]"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड'}</span>
                    </Button>
                  )}
                  {item.portalUrl ? (
                    <a
                      href={item.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-xs font-bold text-[#1D4ED8] no-underline hover:bg-[#DBEAFE]"
                    >
                      <span>{isEn ? 'Govt Portal / GR' : 'शासन पोर्टल / GR'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {showBackupToast ? (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-start gap-3 rounded-2xl border border-[#F59E0B] bg-[#012348] p-4 text-white shadow-2xl"
        >
          <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-xs font-bold leading-relaxed sm:text-sm">
              {isEn
                ? `Financial year ends on 31 March (${fy.label.en}). Please download your notice backup before 1 April.`
                : `आर्थिक वर्ष ३१ मार्चला पूर्ण होत आहे (${fy.label.mr}). कृपया १ एप्रिलपूर्वी नोटीस बॅकअप डाउनलोड करून घ्या.`}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadBackupJson(backup, fy);
                  setShowBackupToast(false);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-extrabold text-[#012348] hover:bg-[#D97706]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Download Backup' : 'बॅकअप डाउनलोड करा'}</span>
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowBackupToast(false)}
            aria-label={isEn ? 'Dismiss notification' : 'सूचना बंद करा'}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </Section>
  );
}
