import { useTranslation } from 'react-i18next';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';

export function NoticeBoard({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation('home');

  return (
    <Section id="notices">
      <SectionTitle
        title={t('home:noticesTitle')}
        as={asHeading}
        to={showViewAll ? '/notices' : undefined}
      />
      <p className="text-sm text-[var(--color-text-muted)]">
        सध्या सर्व अधिकृत सूचना व परिपत्रके ग्रामपंचायत नेज कार्यालयाच्या सूचना फलकावर उपलब्ध आहेत.
      </p>
    </Section>
  );
}
