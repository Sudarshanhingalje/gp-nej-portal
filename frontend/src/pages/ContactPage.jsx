import { ArrowRight, Clock3, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { EmergencyNumbers } from '../features/contact/EmergencyNumbers';
import { VillageDirectory } from '../features/contact/VillageDirectory';

export default function ContactPage() {
  const { t } = useTranslation(['contact', 'common']);

  return (
    <>
      <PageMeta title={t('contact:pageTitle')} />
      <Section>
        <SectionTitle
          title={t('contact:heading')}
          as="h1"
          illustration={{ src: '/images/sections/village-entrance.png', alt: '' }}
        />
        <div className="mb-8 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2">
          <section className="flex h-full min-h-40 items-start gap-4 rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50 p-5 shadow-sm sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F1FF] text-[#064A91]">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="flex min-h-28 flex-1 flex-col items-start">
              <h2 className="text-lg font-extrabold text-[#063B73]">{t('common:addressTitle')}</h2>
              <p className="mt-1 font-bold text-slate-900">{t('common:gpName')}</p>
              <p className="mt-1 text-sm text-slate-600">{t('common:gpAddress')}</p>
              <a
                href="https://maps.google.com/?q=Gram+Panchayat+Nej+Kolhapur"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-3 text-sm font-bold text-[#0759A8] underline decoration-sky-300 underline-offset-4 hover:text-[#012348]"
              >
                {t('contact:mapDirections')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          <section className="flex h-full min-h-40 items-start gap-4 rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50 p-5 shadow-sm sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F1FF] text-[#064A91]">
              <Clock3 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="flex min-h-28 flex-1 flex-col items-start">
              <h2 className="text-lg font-extrabold text-[#063B73]">{t('contact:officeHoursTitle')}</h2>
              <p className="mt-2 rounded-lg bg-[#0877D1] px-3 py-1.5 text-sm font-extrabold text-white shadow-sm">
                {t('contact:officeDays')}
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-[#0759A8]">
                {t('contact:officeTime')}
              </p>
              <p className="mt-auto pt-2 text-xs text-slate-500">{t('contact:officeHolidayNote')}</p>
            </div>
          </section>
        </div>

        <VillageDirectory />

      </Section>
      <EmergencyNumbers />
    </>
  );
}
