import { useTranslation } from 'react-i18next';
import { COMMITTEES_DATA } from '../../data/committees';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Card, CardContent } from '../../components/ui/card';

export function CommitteesSection() {
  const { t } = useTranslation('officials');
  const language = useUiStore((s) => s.language);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {COMMITTEES_DATA.map((item) => (
        <Card key={item.id} className="border-t-4 border-t-[var(--color-gold)]">
          <CardContent className="space-y-2">
            <h2 className="text-lg font-bold text-[var(--color-primary)]">
              {localize(item.name, language)}
            </h2>
            <p className="text-sm text-[var(--color-text)]">
              <strong>{t('committeeResp')}:</strong> {localize(item.responsibility, language)}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              <strong>{t('committeeSchedule')}:</strong> {localize(item.schedule, language)}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
