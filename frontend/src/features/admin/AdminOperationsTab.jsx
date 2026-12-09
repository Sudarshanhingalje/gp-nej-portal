import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { localize } from '../../lib/localize';
import { usePortalStore } from '../../stores/portalStore';
import { useUiStore } from '../../stores/uiStore';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Select } from '../../components/ui/input';

export function AdminOperationsTab() {
  const { t } = useTranslation(['admin', 'services']);
  const language = useUiStore((s) => s.language);
  const notices = usePortalStore((s) => s.notices);
  const works = usePortalStore((s) => s.works);
  const applications = usePortalStore((s) => s.applications);
  const complaints = usePortalStore((s) => s.complaints);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const updateComplaintStatus = usePortalStore((s) => s.updateComplaintStatus);

  const exportCsv = () => {
    const rows = [
      ['Metric', 'Count'],
      ['Total Notices', String(notices.length)],
      ['Works', String(works.length)],
      ['Applications', String(applications.length)],
      ['Complaints', String(complaints.length)],
    ];
    const blob = new Blob(['\uFEFF' + rows.map((r) => r.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gp-nej-admin-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button size="sm" variant="outline" onClick={exportCsv}>
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t('admin:exportReportCsv')}</span>
        </Button>
      </div>

      <Card>
        <CardContent className="space-y-3">
          <h3 className="text-lg font-bold text-[var(--color-primary)]">
            {t('services:trackHeading')}
          </h3>
          {applications.map((app) => (
            <div key={app.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-2">
              <div>
                <div className="font-bold">{app.id}</div>
                <div className="text-sm">{localize(app.type, language)}</div>
              </div>
              <Select
                value={app.status}
                onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                className="w-48"
                aria-label={app.id}
              >
                <option value="received">{t('services:stageReceived')}</option>
                <option value="under_review">{t('services:stageReview')}</option>
                <option value="docs_needed">{t('services:stageDocs')}</option>
                <option value="approved">{t('services:stageApproved')}</option>
                <option value="rejected">{t('services:stageRejected')}</option>
                <option value="completed">{t('services:stageCompleted')}</option>
              </Select>
            </div>
          ))}
        </CardContent>
      </Card>

      {complaints.length > 0 ? (
        <Card>
          <CardContent className="space-y-3">
            <h3 className="text-lg font-bold text-[var(--color-primary)]">
              {t('services:complaintHeading')}
            </h3>
            {complaints.map((cmp) => (
              <div key={cmp.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-2">
                <div>
                  <div className="font-bold">{cmp.id} (Ward {cmp.ward})</div>
                  <div className="text-sm text-[var(--color-text-muted)]">{cmp.summary}</div>
                </div>
                <Select
                  value={cmp.status}
                  onChange={(e) => updateComplaintStatus(cmp.id, e.target.value)}
                  className="w-48"
                  aria-label={cmp.id}
                >
                  <option value="received">{t('services:stageReceived')}</option>
                  <option value="under_review">{t('services:stageReview')}</option>
                  <option value="completed">{t('services:stageCompleted')}</option>
                </Select>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
