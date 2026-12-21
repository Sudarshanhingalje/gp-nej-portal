import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUiStore } from '../stores/uiStore';
import { PageMeta } from '../components/common/PageMeta';
import { Section } from '../components/common/Section';
import { SectionTitle } from '../components/common/SectionTitle';
import { Card, CardContent } from '../components/ui/card';
import { InfrastructureTable } from '../features/facilities/FacilitiesTables';

export default function WaterConnectionPage() {
  const { t } = useTranslation(['services', 'nav']);
  const isEn = useUiStore((s) => s.language) === 'en';
  const infoCards = isEn
    ? [
        { title: '1. Required Documents', body: 'Aadhaar Card, 8A/Property Tax Receipt & Application Form' },
        { title: '2. Processing & Fee', body: 'Verified by Water Supply Staff; official GP receipt issued' },
        { title: '3. Office Hours', body: 'Mon–Sat, 9:45 AM – 6:15 PM at Gram Panchayat Office' },
      ]
    : [
        { title: '१. आवश्यक कागदपत्रे', body: 'आधार कार्ड, ८अ उतारा / घरपट्टी पावती व नळ जोडणी अर्ज' },
        { title: '२. तपासणी व शुल्क', body: 'पाणीपुरवठा कर्मचाऱ्यांची पाहणी; अधिकृत ग्रामपंचायत पावती' },
        { title: '३. अर्ज सादरीकरण वेळ', body: 'सोमवार–शनिवार सकाळी ९:४५ ते सायं. ६:१५ (कार्यालय)' },
      ];

  return (
    <>
      <PageMeta title={t('services:waterConnPageTitle')} />
      <Section>
        <SectionTitle
          title={t('services:cardWaterConnTitle')}
          as="h1"
          illustration={{ src: '/images/illustrations/water-connection.png', alt: '' }}
        />
        <div className="service-detail-layout space-y-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {infoCards.map((c) => (
              <Card key={c.title} className="border-t-4 border-t-[#0E7490] bg-white">
                <CardContent className="p-4">
                  <h2 className="text-sm font-extrabold text-[#012348]">{c.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">{c.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="service-panel rounded-2xl shadow-sm">
            <CardContent className="space-y-4 p-5 sm:p-7">
              <p className="text-base">{t('services:cardWaterConnDesc')}</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {t('services:waterScheduleNote')}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services/forms"
                  className="inline-flex min-h-[46px] items-center rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  {t('nav:forms')}
                </Link>
                <Link
                  to="/services/complaint"
                  className="inline-flex min-h-[46px] items-center rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] no-underline transition-colors hover:bg-[var(--color-surface-muted)]"
                >
                  {t('nav:complaint')}
                </Link>
              </div>
            </CardContent>
          </Card>
          <InfrastructureTable />
        </div>
      </Section>
    </>
  );
}
