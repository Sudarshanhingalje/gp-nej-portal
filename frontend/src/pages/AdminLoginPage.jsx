import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { LoginForm } from '../features/admin/LoginForm';

export default function AdminLoginPage() {
  const { t } = useTranslation('admin');

  return (
    <>
      <PageMeta title={t('pageTitle')} />
      <Section>
        <div className="mx-auto max-w-md">
          <SectionTitle title={t('dialogTitle')} as="h1" />
          <Card>
            <CardContent>
              <LoginForm />
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
