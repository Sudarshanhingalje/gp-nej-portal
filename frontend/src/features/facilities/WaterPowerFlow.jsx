import { createElement } from 'react';
import { Droplets, Waves, Zap } from 'lucide-react';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { FacilityGalleryStrip } from './FacilityGalleryStrip';
import { useUiStore } from '../../stores/uiStore';

const COPY = {
  mr: {
    intro: 'गावातील पाणी व वीज व्यवस्थेचा सोपा प्रवाह. खालील नोंदी २०११ च्या आहेत; सध्याची स्थिती व वेळापत्रक पडताळणी आवश्यक.',
    water: 'पाण्याचा प्रवाह', power: 'वीजपुरवठा',
    waterSteps: [['जलस्रोत', 'विहीर व हातपंप (२०११ नोंद)'], ['साठवण', 'पाण्याची टाकी (नमुना फोटो; संख्या/क्षमता पडताळणी आवश्यक)'], ['वितरण', 'नळपाणीपुरवठा (२०११ नोंद)'], ['घरे व सार्वजनिक ठिकाणे', 'वितरणाचा सध्याचा तपशील ग्रामपंचायतीकडून पुष्टी होणे बाकी']],
    powerSteps: [['वीज जाळे', 'गावातील वीज जोडणीचा नकाशा/तपशील उपलब्ध नाही'], ['शेती वीज', 'जुनी नोंद: उन्हाळ्यात १६ तास, हिवाळ्यात १८ तास; सध्याचे वेळापत्रक समजू नये']],
    photos: 'पाणीपुरवठ्याची छायाचित्रे (नमुना)', note: '२०११ नोंद: सिंचनाखालील क्षेत्र ३०१ हेक्टर; सांडपाणी व्यवस्था उघडी गटार अशी नोंद. पाणीपुरवठा फोटो नमुना आहेत; प्रत्यक्ष ठिकाण व सद्यस्थिती पडताळलेली नाही.',
  },
  en: {
    intro: 'A simple view of village water and electricity systems. The records below are from 2011; current status and schedules need verification.',
    water: 'Water flow', power: 'Electricity supply',
    waterSteps: [['Water sources', 'Wells and handpumps (2011 record)'], ['Storage', 'Water tank (sample photo; count/capacity need verification)'], ['Distribution', 'Piped water supply (2011 record)'], ['Homes & public places', 'Current distribution details await Gram Panchayat confirmation']],
    powerSteps: [['Electricity network', 'A village power connection map/details are not available'], ['Agricultural power', 'Old record: 16 hours in summer, 18 in winter; this should not be treated as the current schedule']],
    photos: 'Water supply photos (sample)', note: '2011 record: 301 hectares under irrigation; drainage recorded as open drains. Water supply photos are samples; actual locations and current status are unverified.',
  },
  hi: {
    intro: 'गाँव की जल और बिजली व्यवस्था का सरल प्रवाह। नीचे के अभिलेख २०११ के हैं; वर्तमान स्थिति और समय-सारणी सत्यापित करनी होगी।',
    water: 'जल प्रवाह', power: 'बिजली आपूर्ति',
    waterSteps: [['जल स्रोत', 'कुएँ और हैंडपंप (२०११ अभिलेख)'], ['भंडारण', 'पानी की टंकी (नमूना फोटो; संख्या/क्षमता सत्यापन आवश्यक)'], ['वितरण', 'नल जल आपूर्ति (२०११ अभिलेख)'], ['घर और सार्वजनिक स्थान', 'वर्तमान वितरण विवरण ग्राम पंचायत की पुष्टि के लिए लंबित']],
    powerSteps: [['बिजली नेटवर्क', 'गाँव का बिजली कनेक्शन नक्शा/विवरण उपलब्ध नहीं'], ['कृषि बिजली', 'पुराना अभिलेख: गर्मियों में १६ घंटे, सर्दियों में १८ घंटे; इसे वर्तमान समय-सारणी न मानें']],
    photos: 'जल आपूर्ति के फोटो (नमूना)', note: '२०११ अभिलेख: ३०१ हेक्टेयर सिंचित क्षेत्र; जल निकासी खुली नाली दर्ज है। जल आपूर्ति के फोटो नमूने हैं; वास्तविक स्थान और वर्तमान स्थिति सत्यापित नहीं है।',
  },
};

function FlowLane({ title, steps, icon: Icon, tone = 'blue' }) {
  const colors = tone === 'amber' ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-sky-200 bg-sky-50 text-sky-800';
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">{createElement(Icon, { className: 'h-5 w-5 text-sky-700', 'aria-hidden': true })}{title}</h2>
      <ol className="grid gap-3 md:grid-cols-4">
        {steps.map(([heading, detail], index) => (
          <li key={heading} className={`relative min-h-36 rounded-2xl border p-4 shadow-sm ${colors}`}>
            <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm"><span className="text-sm font-black">{index + 1}</span></span>
            <h3 className="font-bold text-slate-900">{heading}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">{detail}</p>
            {index < steps.length - 1 && <span className="absolute top-7 -right-2 z-10 hidden h-4 w-4 rotate-45 border-t-2 border-r-2 border-current bg-white md:block" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WaterPowerFlow() {
  const language = useUiStore((s) => s.language);
  const copy = COPY[language] || COPY.mr;
  return (
    <div className="space-y-7">
      <p className="max-w-3xl text-sm leading-7 text-[var(--color-text-muted)]">{copy.intro}</p>
      <FlowLane title={copy.water} steps={copy.waterSteps} icon={Droplets} />
      <FlowLane title={copy.power} steps={copy.powerSteps} icon={Zap} tone="amber" />
      <p className="flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950"><Waves className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{copy.note}</p>
      <FacilityGalleryStrip items={MEDIA_MANIFEST.facilities.water} title={copy.photos} />
    </div>
  );
}
