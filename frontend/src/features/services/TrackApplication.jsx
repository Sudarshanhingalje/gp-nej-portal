import { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate } from '../../lib/format';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';

const STATUS_KEY = {
  received: 'stageReceived',
  under_review: 'stageReview',
  docs_needed: 'stageDocs',
  approved: 'stageApproved',
  rejected: 'stageRejected',
  completed: 'stageCompleted',
};

export function TrackApplication() {
  const { t } = useTranslation(['services', 'common']);
  const language = useUiStore((s) => s.language);
  const applications = usePortalStore((s) => s.applications);
  const complaints = usePortalStore((s) => s.complaints);

  const [queryId, setQueryId] = useState('NEJ-APP-101');
  const [searched, setSearched] = useState('NEJ-APP-101');

  const allTrackable = [
    ...applications,
    ...complaints.map((c) => ({
      id: c.id,
      date: c.date,
      type: { mr: `तक्रार (${c.category})`, en: `Complaint (${c.category})`, hi: `शिकायत (${c.category})` },
      status: c.status,
      officer: { mr: 'तक्रार निवारण कक्ष (डेमो)', en: 'Grievance Cell (Demo)', hi: 'शिकायत निवारण कक्ष (डेमो)' },
      note: c.actionNote || { mr: 'नोंद प्राप्त झाली आहे.', en: 'Complaint logged.', hi: 'शिकायत दर्ज हुई।' },
    })),
  ];

  const found = allTrackable.find(
    (item) => item.id.toUpperCase() === searched.trim().toUpperCase()
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearched(queryId);
  };

  return (
    <Card className="service-panel rounded-2xl shadow-sm">
      <CardContent className="space-y-6 p-5 sm:p-7">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="track-id" className="mb-1 block text-sm font-semibold">
              {t('services:trackInputLabel')}
            </label>
            <Input
              id="track-id"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
            />
          </div>
          <Button type="submit">{t('services:trackButton')}</Button>
        </form>

        {found ? (
          <div className="service-result-card space-y-3 rounded-2xl border border-[var(--color-success)]/30 bg-[var(--color-bg)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
                <ClipboardCheck className="h-5 w-5 text-[var(--color-success)]" aria-hidden="true" />
                <span>{found.id}</span>
              </div>
              <Badge variant={found.status === 'rejected' ? 'danger' : 'success'}>
                {t(`services:${STATUS_KEY[found.status] || 'stageReceived'}`)}
              </Badge>
            </div>
            <p className="text-sm font-semibold">{localize(found.type, language)}</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {formatDate(found.date, language)} • {localize(found.officer, language)}
            </p>
            <p className="text-sm">{localize(found.note, language)}</p>
          </div>
        ) : (
          <p role="status" className="text-sm font-semibold text-[var(--color-danger)]">
            {t('services:trackNotFound')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
