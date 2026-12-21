import { createElement } from 'react';
import { HeartPulse, MapPin, Phone, ShieldPlus, UsersRound } from 'lucide-react';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { FacilityGalleryStrip } from './FacilityGalleryStrip';
import { useUiStore } from '../../stores/uiStore';

const COPY = {
  mr: {
    intro: 'गावातील उपलब्ध आरोग्य नोंदींचा सेवा-पथ. वेळ व संपर्काची अधिकृत माहिती उपलब्ध झाल्यावर येथे दाखवली जाईल.',
    steps: [
      ['आरोग्य उपकेंद्र', '२०११ च्या नोंदीत १ उपकेंद्र. सध्याची कार्यस्थिती व पत्ता पडताळणी आवश्यक.'],
      ['आरोग्य सेवा', 'उपलब्ध सेवा व सेवा-दिवसांची अद्ययावत यादी ग्रामपंचायतीकडून पुष्टी झाल्यावर जोडली जाईल.'],
      ['आशा सेविका व औषध दुकान', '२०११ नोंदीत आशा सेविका उपलब्ध व १ औषध दुकान. सध्याचे नाव, वेळ व संपर्क पडताळणी आवश्यक.'],
      ['वेळ, संपर्क व आपत्कालीन मदत', 'केंद्राची वेळ व स्थानिक संपर्क क्रमांक अद्याप पुष्टी झालेले नाहीत. रुग्णवाहिका सेवेसाठी १०८.'],
    ],
    photos: 'आरोग्य सुविधांची छायाचित्रे (नमुना)',
    note: 'छायाचित्रे नमुना आहेत; प्रत्यक्ष केंद्राची ओळख व सद्यस्थिती पडताळलेली नाही.',
  },
  en: {
    intro: 'A service path based on available village health records. Verified timings and contact details will be added when confirmed.',
    steps: [
      ['Health Sub-Centre', 'One sub-centre appears in the 2011 record. Current operation and address need verification.'],
      ['Health Services', 'An updated list of services and service days will be added after Gram Panchayat confirmation.'],
      ['ASHA Worker & Pharmacy', 'The 2011 record lists an ASHA worker and one pharmacy. Current names, hours, and contacts need verification.'],
      ['Hours, Contact & Emergency Help', 'Centre hours and local contacts are not yet confirmed. For ambulance service, dial 108.'],
    ],
    photos: 'Health facility photos (sample)',
    note: 'These are sample images; the actual facility identity and current status are unverified.',
  },
  hi: {
    intro: 'उपलब्ध ग्राम स्वास्थ्य अभिलेखों पर आधारित सेवा-पथ। पुष्टि होने पर समय और संपर्क जानकारी जोड़ी जाएगी।',
    steps: [
      ['स्वास्थ्य उपकेंद्र', '२०११ के अभिलेख में १ उपकेंद्र। वर्तमान स्थिति और पता सत्यापित करना आवश्यक है।'],
      ['स्वास्थ्य सेवाएँ', 'ग्राम पंचायत की पुष्टि के बाद सेवाओं और सेवा-दिवसों की सूची जोड़ी जाएगी।'],
      ['आशा कार्यकर्ता और दवा दुकान', '२०११ अभिलेख में आशा कार्यकर्ता और १ दवा दुकान दर्ज है। वर्तमान नाम, समय और संपर्क सत्यापन आवश्यक है।'],
      ['समय, संपर्क और आपातकालीन सहायता', 'केंद्र का समय और स्थानीय संपर्क अभी पुष्ट नहीं हैं। एम्बुलेंस सेवा के लिए १०८ डायल करें।'],
    ],
    photos: 'स्वास्थ्य सुविधा के फोटो (नमूना)',
    note: 'ये नमूना चित्र हैं; वास्तविक केंद्र की पहचान और वर्तमान स्थिति सत्यापित नहीं है।',
  },
};

const ICONS = [MapPin, HeartPulse, UsersRound, Phone];

export function HealthServicePath() {
  const language = useUiStore((s) => s.language);
  const copy = COPY[language] || COPY.mr;
  return (
    <div className="space-y-7">
      <p className="max-w-3xl text-sm leading-7 text-[var(--color-text-muted)]">{copy.intro}</p>
      <ol className="relative grid gap-3 md:grid-cols-4">
        <div className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-teal-200 md:block" aria-hidden="true" />
        {copy.steps.map(([title, detail], index) => {
          const Icon = ICONS[index];
          return (
            <li key={title} className="relative rounded-2xl border border-teal-100 bg-gradient-to-b from-teal-50 to-white p-4 shadow-sm">
              <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
                {createElement(Icon, { className: 'h-5 w-5', 'aria-hidden': true })}
              </span>
              <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-teal-800">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="font-bold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              {index < copy.steps.length - 1 && <span className="absolute top-5 -right-2 z-10 hidden h-4 w-4 rotate-45 border-t-2 border-r-2 border-teal-300 bg-white md:block" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
      <p className="flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950"><ShieldPlus className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{copy.note}</p>
      <FacilityGalleryStrip items={MEDIA_MANIFEST.facilities.health} title={copy.photos} />
    </div>
  );
}
