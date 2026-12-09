import { useTranslation } from 'react-i18next';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { useOfficials } from '../features/officials/useOfficials';

export default function StaffPage() {
  const { t } = useTranslation('officials');
  const language = useUiStore((s) => s.language);
  const { data } = useOfficials();
  const staff = data?.staff || [];

  return (
    <>
      <PageMeta title={t('staffPageTitle')} />
      <Section>
        <SectionTitle title={t('staffHeading')} as="h1" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {staff.map((member) => (
            <Card key={member.id}>
              <CardContent>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {localize(member.role, language)}
                </h2>
                <p className="mt-1 text-[var(--color-text-muted)]">
                  {localize(member.name, language)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
