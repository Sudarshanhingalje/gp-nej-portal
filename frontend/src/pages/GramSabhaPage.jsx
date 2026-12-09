import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { EmptyState } from '../components/common/EmptyState';
import { Card, CardContent } from '../components/ui/card';

export default function GramSabhaPage() {
  const { t } = useTranslation(['officials', 'common']);

  return (
    <>
      <PageMeta title={t('officials:gramSabhaPageTitle')} />
      <Section>
        <SectionTitle title={t('officials:gramSabhaHeading')} as="h1" />
        <div className="space-y-4">
          <Card>
            <CardContent>
              <p className="text-base">{t('officials:gramSabhaText')}</p>
            </CardContent>
          </Card>
          <EmptyState message={t('common:compilingInfo')} />
        </div>
      </Section>
    </>
  );
}
