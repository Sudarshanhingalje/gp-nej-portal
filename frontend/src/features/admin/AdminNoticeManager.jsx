import { useState } from 'react';
import { Archive, Pin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { localize } from '../../lib/localize';
import { sanitizeText } from '../../lib/sanitize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input, Select } from '../../components/ui/input';

export function AdminNoticeManager() {
  const { t } = useTranslation(['admin', 'notices']);
  const language = useUiStore((s) => s.language);
  const notices = usePortalStore((s) => s.notices);
  const addNotice = usePortalStore((s) => s.addNotice);
  const togglePinNotice = usePortalStore((s) => s.togglePinNotice);
  const toggleArchiveNotice = usePortalStore((s) => s.toggleArchiveNotice);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('notice');
  const [expiryDate, setExpiryDate] = useState('2027-03-31');
  const [urgent, setUrgent] = useState(false);
  const [pdfDataUrl, setPdfDataUrl] = useState('');
  const [pdfFileName, setPdfFileName] = useState('');

  const handlePdfChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPdfDataUrl('');
      setPdfFileName('');
      return;
    }
    setPdfFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPdfDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const clean = sanitizeText(title);
    if (clean.length < 4) return;
    addNotice({
      id: `not-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      publishedAt: new Date().toISOString(),
      expiryDate: expiryDate || undefined,
      category,
      department: { mr: 'ग्रामपंचायत प्रशासन', en: 'GP Admin', hi: 'ग्राम पंचायत प्रशासन' },
      pinned: true,
      urgent,
      archived: false,
      isSample: false,
      pdfDataUrl: pdfDataUrl || undefined,
      pdfFileName: pdfFileName || undefined,
      title: { mr: clean, en: clean, hi: clean },
      referenceNo: `GP-NEJ/LIVE/${String(Date.now()).slice(-3)}`,
    });
    setTitle('');
    setUrgent(false);
    setPdfDataUrl('');
    setPdfFileName('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <h2 className="mb-3 text-lg font-bold text-[var(--color-primary)]">
            {t('admin:publishNoticeTitle')}
          </h2>
          <form onSubmit={handlePublish} className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label htmlFor="adm-not-title" className="mb-1 block text-sm font-semibold">
                {t('admin:noticeTitleInput')}
              </label>
              <Input
                id="adm-not-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                minLength={4}
              />
            </div>

            <div>
              <label htmlFor="adm-not-cat" className="mb-1 block text-sm font-semibold">
                {t('admin:noticeCatInput')}
              </label>
              <Select id="adm-not-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="notice">{t('notices:tabNotice')}</option>
                <option value="circular">{t('notices:tabCircular')}</option>
                <option value="form">{t('notices:tabForm')}</option>
              </Select>
            </div>

            <div>
              <label htmlFor="adm-not-exp" className="mb-1 block text-sm font-semibold">
                {t('admin:noticeExpiryInput')}
              </label>
              <Input
                id="adm-not-exp"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="adm-not-pdf" className="mb-1 block text-sm font-semibold">
                सूचना PDF अपलोड करा (पर्यायी)
              </label>
              <Input
                id="adm-not-pdf"
                type="file"
                accept="application/pdf"
                onChange={handlePdfChange}
              />
              {pdfFileName ? (
                <p className="mt-1 text-xs font-medium text-[var(--color-primary)]">
                  निवडलेली फाईल: {pdfFileName}
                </p>
              ) : null}
            </div>

            <div className="flex items-center gap-2 md:col-span-3">
              <input
                id="adm-not-urg"
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="adm-not-urg" className="text-sm font-semibold">
                {t('admin:noticeUrgentInput')}
              </label>
            </div>

            <Button type="submit">{t('admin:publishBtn')}</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {notices.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{localize(item.title, language)}</div>
                <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
                  <span>{item.referenceNo}</span>
                  {item.pinned ? <Badge variant="primary">{t('notices:pinnedLabel')}</Badge> : null}
                  {item.archived ? <Badge variant="neutral">{t('notices:tabArchived')}</Badge> : null}
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => togglePinNotice(item.id)}>
                  <Pin className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => toggleArchiveNotice(item.id)}>
                  <Archive className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
