import { useMemo, useState } from 'react';
import { BookOpen, Download, Search, X } from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { LIBRARY_CATEGORIES } from '../../data/libraryBooks';
import catalog from '../../data/libraryCatalog.json';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Button } from '../../components/ui/button';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { ShelfCornerVines } from './ShelfDecor';
import './libraryShelf.css';

const BOOK_PALETTES = [
  { cover: '#f3e8d0', ink: '#462b21', trim: '#a76e33' },
  { cover: '#982b35', ink: '#fff4dc', trim: '#e8bb60' },
  { cover: '#184678', ink: '#fff4dc', trim: '#e8bb60' },
  { cover: '#245b45', ink: '#fff4dc', trim: '#e8bb60' },
  { cover: '#633d71', ink: '#fff4dc', trim: '#e8bb60' },
  { cover: '#ae5821', ink: '#fff4dc', trim: '#f6d58a' },
];

function bookColors(id) {
  const index = [...id].reduce((sum, char) => sum + char.codePointAt(0), 0);
  const palette = BOOK_PALETTES[index % BOOK_PALETTES.length];
  return { '--book': palette.cover, '--book-ink': palette.ink, '--book-trim': palette.trim };
}

function ShelfBook({ book, language, onOpen }) {
  const title = localize(book.title, language);
  return (
    <button type="button" className="library-book" style={bookColors(book.id)}
      onClick={() => onOpen(book)} aria-label={title}>
      <span className="library-book-spine" aria-hidden="true">
        <span className="library-book-band" />
        <span className="library-book-name">{title}</span>
        <BookOpen size={16} />
        <span className="library-book-band" />
      </span>
      <span className="library-book-cover" aria-hidden="true">
        <BookOpen size={22} /><strong>{title}</strong>
      </span>
    </button>
  );
}

function BookDetails({ book, language, onClose }) {
  const en = language === 'en';
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="library-dialog-overlay" />
        <DialogPrimitive.Content className="library-dialog" aria-describedby={undefined}>
          <DialogPrimitive.Close className="library-dialog-close" aria-label={en ? 'Close' : 'बंद करा'}>
            <X size={20} />
          </DialogPrimitive.Close>
          <div className="library-detail-book" style={bookColors(book.id)}>
            <BookOpen size={22} aria-hidden="true" />
            <DialogPrimitive.Title className="library-detail-title">
              {localize(book.title, language)}
            </DialogPrimitive.Title>
            {localize(book.author, language) && <span>{localize(book.author, language)}</span>}
          </div>
          <p className="library-detail-meta">
            {book.pages ? (en ? 'Pages: ' : 'पाने · ') + book.pages + ' · ' : ''}
            {(book.bytes / 1024 / 1024).toFixed(2)} MB
          </p>
          <div className="library-detail-actions">
            <a href={book.pdfUrl} target="_blank" rel="noopener noreferrer" className="library-read">
              <BookOpen size={17} />{en ? 'Read' : 'वाचा'}
            </a>
            <a href={book.pdfUrl} download className="library-download">
              <Download size={17} />{en ? 'Download' : 'डाउनलोड'}
            </a>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </Dialog>
  );
}


export function DigitalLibrarySection() {
  const language = useUiStore((s) => s.language);
  const en = language === 'en';
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const books = useMemo(() => {
    const query = search.trim().toLowerCase();
    return catalog.filter((book) =>
      (category === 'all' || book.category === category) &&
      (!query || [book.title, book.author].some((value) =>
        localize(value, language).toLowerCase().includes(query))));
  }, [category, search, language]);
  const pageCount = Math.ceil(books.length / 12);
  const visible = books.slice(page * 12, (page + 1) * 12);
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {LIBRARY_CATEGORIES.map((item) => (
            <Button key={item.id} size="sm" variant={category === item.id ? 'primary' : 'outline'}
              onClick={() => { setCategory(item.id); setPage(0); }}>{localize(item.label, language)}</Button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
          <Input type="search" value={search} aria-label={en ? 'Search books' : 'पुस्तक शोधा'}
            placeholder={en ? 'Search book or author' : 'पुस्तक किंवा लेखक शोधा'}
            className="pl-9" onChange={(event) => { setSearch(event.target.value); setPage(0); }} />
        </div>
      </div>
      <div className="library-cabinet">
        <ShelfCornerVines position="left" /><ShelfCornerVines position="right" />
        {Array.from({ length: Math.ceil(visible.length / 3) }, (_, row) => (
          <div key={row} className="library-shelf">
            {visible.slice(row * 3, row * 3 + 3).map((book) => (
              <ShelfBook key={book.id} book={book} language={language} onOpen={setSelected} />
            ))}
          </div>
        ))}
        {!visible.length && <p role="status" className="library-empty">
          {en ? 'No matching books available.' : 'पुस्तके उपलब्ध नाहीत किंवा शोधाशी जुळत नाहीत.'}
        </p>}
      </div>
      {pageCount > 1 && <div className="flex items-center justify-center gap-3">
        <Button variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>{en ? 'Previous' : 'मागे'}</Button>
        <span>{page + 1} / {pageCount}</span>
        <Button variant="outline" disabled={page + 1 >= pageCount} onClick={() => setPage(page + 1)}>{en ? 'Next' : 'पुढे'}</Button>
      </div>}
      {selected && <BookDetails key={selected.id} book={selected} language={language} onClose={() => setSelected(null)} />}
    </div>
  );
}


