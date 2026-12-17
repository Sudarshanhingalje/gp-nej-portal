import { useState } from 'react';
import { Briefcase, Droplets, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { localize } from '../lib/localize';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { useOfficials } from '../features/officials/useOfficials';

function StaffAvatar({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-[#EEF3FA] bg-[#F1F5F9] shadow-xs">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <User className="h-10 w-10 text-[#64748B]" aria-hidden="true" />
      )}
    </div>
  );
}

function StaffColumn({ title, iconEl, accentClass, members, language }) {
  return (
    <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
      <div className={`flex items-center gap-2 border-b border-[#E2E8F0] pb-3 font-extrabold ${accentClass}`}>
        {iconEl}
        <h2 className="text-lg">{title}</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {members.map((member) => {
          const name = localize(member.name, language);
          const role = localize(member.role, language);
          return (
            <Card
              key={member.id}
              className="border border-[#E2E8F0] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center p-5 text-center">
                <StaffAvatar src={member.photo} alt={name} />
                <span className="mt-3 rounded-full bg-[#EEF3FA] px-3 py-0.5 text-xs font-bold text-[#012348]">
                  {role}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#0F172A]">{name}</h3>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default function StaffPage() {
  const { t } = useTranslation('officials');
  const language = useUiStore((s) => s.language);
  const { data } = useOfficials();
  const staff = data?.staff || [];

  const officeStaff = staff.filter((m) => m.group === 'office');
  const waterStaff = staff.filter((m) => m.group === 'water');

  return (
    <>
      <PageMeta title={t('staffPageTitle')} />
      <Section>
        <SectionTitle title={t('staffHeading')} as="h1" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <StaffColumn
            title={
              language === 'en'
                ? 'Gram Panchayat Office Staff'
                : 'ग्रामपंचायत कार्यालयीन कर्मचारी'
            }
            iconEl={<Briefcase className="h-5 w-5 shrink-0" aria-hidden="true" />}
            accentClass="text-[#012348]"
            members={officeStaff}
            language={language}
          />
          <StaffColumn
            title={language === 'en' ? 'Water Supply Staff' : 'पाणीपुरवठा कर्मचारी'}
            iconEl={<Droplets className="h-5 w-5 shrink-0" aria-hidden="true" />}
            accentClass="text-[#0F766E]"
            members={waterStaff}
            language={language}
          />
        </div>
      </Section>
    </>
  );
}
