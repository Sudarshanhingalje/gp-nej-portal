import { Download, Eye, FileText } from 'lucide-react';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent } from '../../components/ui/dialog';

export function BookReaderModal({
  book,
  readerUrl,
  showPdfPane,
  setShowPdfPane,
  language,
  onClose,
  onDownload,
}) {
  const isEn = language === 'en';

  return (
    <Dialog
      open={Boolean(book)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        title={book ? localize(book.title, language) : ''}
        className="max-w-4xl border-[#BFDBFE] bg-gradient-to-br from-white to-[#F0F9FF]"
      >
        {book ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white/90 p-3.5 shadow-2xs">
              <div>
                <p className="text-sm font-extrabold text-[#1D4ED8]">
                  {localize(book.author, language)}
                </p>
                <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">
                  {localize(book.summary, language)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{formatNumber(book.pages, language)} {isEn ? 'Pages' : 'पाने'}</span>
                </span>
                <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#15803D]">
                  PDF • {book.size}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button
                size="sm"
                className="bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-xs hover:from-[#1E40AF] hover:to-[#1D4ED8]"
                onClick={() => setShowPdfPane(true)}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Read Online' : 'वाचा (Read)'}</span>
              </Button>
              <Button
                size="sm"
                className="bg-[#15803D] text-white shadow-xs hover:bg-[#166534]"
                onClick={() => onDownload(book)}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड करा'}</span>
              </Button>
            </div>

            {showPdfPane ? (
              <iframe
                title={localize(book.title, language)}
                src={readerUrl}
                className="h-[58vh] w-full rounded-xl border border-sky-200 bg-white shadow-inner"
              />
            ) : null}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
