import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function AdminDashboardPage() {
  const { t } = useTranslation('admin');
  const navigate = useNavigate();
  const demoAdminUser = useUiStore((s) => s.demoAdminUser);
  const clearDemoAdminUser = useUiStore((s) => s.clearDemoAdminUser);

  const ROLE_KEYS = {
    gramsevak: 'admin:roleGramsevak',
    clerk: 'admin:roleClerk',
    sarpanch: 'admin:roleSarpanch',
    superadmin: 'admin:roleSuperAdmin',
  };

  const roleLabel = demoAdminUser?.role ? t(ROLE_KEYS[demoAdminUser.role] || demoAdminUser.role) : '';

  const handleLogout = () => {
    clearDemoAdminUser();
    navigate('/');
  };

  return (
    <>
      <PageMeta title={t('admin:dashboardTitle')} />
      <Section>
        <SectionTitle title={t('admin:dashboardHeading')} as="h1" />

        <Card className="mb-6">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
            <p className="m-0 text-sm font-medium">
              {t('admin:dashboardWelcome', {
                user: demoAdminUser?.username || '',
                role: roleLabel,
              })}
            </p>
            <Button variant="outline" onClick={handleLogout}>
              {t('admin:logoutButton')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-sm text-[var(--color-text-muted)]">
            हे संकेतस्थळ सध्या स्टॅटिक (Static) स्वरूपात कार्यरत आहे. अंतर्गत प्रशासकीय व्यवस्थापन विभाग सध्या बंद ठेवण्यात आला आहे.
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
