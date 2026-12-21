import { useMemo, useState } from 'react';
import { BookOpen, Download, Eye, Search } from 'lucide-react';
import { LIBRARY_BOOKS, LIBRARY_CATEGORIES } from '../../data/libraryBooks';
import { formatNumber } from '../../lib/format';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Dialog, DialogContent } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';

const COVER_THEMES = {
  law: 'from-[#012348] to-[#0F3A70]',
  agriculture: 'from-[#166534] to-[#15803D]',
  history: 'from-[#B45309] to-[#D97706]',
  schemes: 'from-[#0E7490] to-[#0369A1]',
};

function createBookPdfUrl(book) {
  const title = book.title.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const author = book.author.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const summary = book.summary.en.replace(/[^\x20-\x7E]/g, ' ').trim();
  const esc = (s) => s.replace(/[()\\]/g, '\\$&');
  const stream = `BT /F1 16 Tf 50 740 Td (Gram Panchayat Nej - Digital Library) Tj 0 -30 Td /F1 13 Tf (${esc(title)}) Tj 0 -22 Td /F1 10 Tf (Author: ${esc(author)}) Tj 0 -24 Td (${esc(summary.slice(0, 85))}) Tj 0 -16 Td (${esc(summary.slice(85))}) Tj ET`;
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
0000000430 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
500
%%EOF`;
  return URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
}

export function DigitalLibrarySection() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');
  const [readingBook, setReadingBook] = useState(null);
  const [readerUrl, setReaderUrl] = useState('');

  const books = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LIBRARY_BOOKS.filter((b) => {
      if (cat !== 'all' && b.category !== cat) return false;
      if (!q) return true;
      return (
        localize(b.title, language).toLowerCase().includes(q) ||
        localize(b.author, language).toLowerCase().includes(q)
      );
    });
  }, [cat, search, language]);

  const handleRead = (book) => {
    if (readerUrl) URL.revokeObjectURL(readerUrl);
    setReaderUrl(createBookPdfUrl(book));
    setReadingBook(book);
  };

  const handleDownload = (book) => {
    const url = createBookPdfUrl(book);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.id}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {LIBRARY_CATEGORIES.map((c) => (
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

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isEn ? 'Search book or author...' : 'पुस्तक किंवा लेखक शोधा...'}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
          const coverBg = COVER_THEMES[book.category] || COVER_THEMES.law;
          return (
            <Card key={book.id} className="flex flex-col overflow-hidden border border-[#E2E8F0] bg-white shadow-xs transition-shadow hover:shadow-md">
              <div className={`flex items-center justify-between bg-gradient-to-r ${coverBg} px-4 py-3 text-white`}>
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                  PDF • {formatNumber(book.pages, language)} {isEn ? 'pages' : 'पाने'} • {book.size}
                </span>
              </div>
              <CardContent className="flex flex-1 flex-col gap-3 p-5">

              <div>
                <h2 className="text-base font-bold text-[var(--color-primary)]">
                  {localize(book.title, language)}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#64748B]">
                  {localize(book.author, language)}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm">
                {localize(book.summary, language)}
              </p>

              <div className="mt-auto flex gap-2 pt-2">
                <Button size="sm" variant="primary" className="flex-1" onClick={() => handleRead(book)}>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Read' : 'वाचा (Read)'}</span>
                </Button>
                <Button size="sm" variant="outline" className="flex-1" onClick={() => handleDownload(book)}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Download' : 'डाउनलोड'}</span>
                </Button>
              </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog
        open={Boolean(readingBook)}
        onOpenChange={(open) => {
          if (!open) {
            setReadingBook(null);
            if (readerUrl) URL.revokeObjectURL(readerUrl);
            setReaderUrl('');
          }
        }}
      >
        <DialogContent
          title={readingBook ? localize(readingBook.title, language) : ''}
          className="max-w-4xl"
        >
          {readingBook ? (
            <div className="space-y-3">
              <p className="text-xs text-[var(--color-text-muted)] sm:text-sm">
                {localize(readingBook.author, language)} — {localize(readingBook.summary, language)}
              </p>
              <iframe
                title={localize(readingBook.title, language)}
                src={readerUrl}
                className="h-[62vh] w-full rounded border border-[var(--color-border)] bg-white"
              />
              <div className="flex justify-end">
                <Button size="sm" variant="primary" onClick={() => handleDownload(readingBook)}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Download PDF' : 'PDF डाउनलोड करा'}</span>
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
