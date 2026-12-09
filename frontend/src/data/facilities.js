export const SCHOOLS_DATA = [
  {
    id: 'school-1',
    name: {
      mr: 'विद्या मंदिर नेज',
      en: 'Vidya Mandir Nej',
      hi: 'विद्या मंदिर नेज',
    },
    management: {
      mr: 'जिल्हा परिषद शाळा',
      en: 'Zilla Parishad School',
      hi: 'जिला परिषद विद्यालय',
    },
    status: {
      mr: 'सध्याची संख्या, माध्यम व मुख्याध्यापक पडताळणी आवश्यक',
      en: 'Current count, medium, and headmaster require verification',
      hi: 'वर्तमान संख्या, माध्यम और प्रधानाध्यापक का सत्यापन आवश्यक',
    },
  },
  {
    id: 'school-2',
    name: {
      mr: 'आदर्श प्राथमिक विद्यामंदिर नेज',
      en: 'Adarsh Prathamik Vidyamandir Nej',
      hi: 'आदर्श प्राथमिक विद्यामंदिर नेज',
    },
    management: {
      mr: 'स्वयं-अर्थसहाय्यित',
      en: 'Self-Financed',
      hi: 'स्व-वित्तपोषित',
    },
    status: {
      mr: 'सध्याची संख्या, माध्यम व मुख्याध्यापक पडताळणी आवश्यक',
      en: 'Current count, medium, and headmaster require verification',
      hi: 'वर्तमान संख्या, माध्यम और प्रधानाध्यापक का सत्यापन आवश्यक',
    },
  },
  {
    id: 'school-3',
    name: {
      mr: 'आदर्श विद्यामंदिर नेज',
      en: 'Adarsh Vidyamandir Nej',
      hi: 'आदर्श विद्यामंदिर नेज',
    },
    management: {
      mr: 'स्वयं-अर्थसहाय्यित',
      en: 'Self-Financed',
      hi: 'स्व-वित्तपोषित',
    },
    status: {
      mr: 'सध्याची संख्या, माध्यम व मुख्याध्यापक पडताळणी आवश्यक',
      en: 'Current count, medium, and headmaster require verification',
      hi: 'वर्तमान संख्या, माध्यम और प्रधानाध्यापक का सत्यापन आवश्यक',
    },
  },
];

export const HEALTH_FACILITIES_DATA = [
  {
    id: 'subcenter',
    item: { mr: 'प्राथमिक आरोग्य उपकेंद्र', en: 'Primary Health Sub-Centre', hi: 'प्राथमिक स्वास्थ्य उपकेंद्र' },
    record: { mr: '१ (२०११ नोंद)', en: '1 (2011 Record)', hi: '१ (२०११ अभिलेख)' },
  },
  {
    id: 'asha',
    item: { mr: 'आशा सेविका', en: 'ASHA Worker', hi: 'आशा कार्यकर्ता' },
    record: { mr: 'उपलब्ध (२०११ नोंद)', en: 'Available (2011 Record)', hi: 'उपलब्ध (२०११ अभिलेख)' },
  },
  {
    id: 'medical-store',
    item: { mr: 'औषध दुकान', en: 'Medical Store / Pharmacy', hi: 'औषधि दुकान' },
    record: { mr: '१ (२०११ नोंद)', en: '1 (2011 Record)', hi: '१ (२०११ अभिलेख)' },
  },
  {
    id: 'phc',
    item: { mr: 'प्राथमिक आरोग्य केंद्र (PHC)', en: 'Primary Health Centre (PHC)', hi: 'प्राथमिक स्वास्थ्य केंद्र (PHC)' },
    record: {
      mr: 'गावात असल्याची खात्रीशीर नोंद नाही',
      en: 'No confirmed record inside the village',
      hi: 'गाँव में होने का निश्चित अभिलेख नहीं है',
    },
  },
];

export const INFRASTRUCTURE_DATA = [
  {
    id: 'water',
    item: { mr: 'पिण्याचे पाणी', en: 'Drinking Water', hi: 'पेयजल' },
    record: {
      mr: 'नळपाणी, विहीर, हातपंप (२०११ नोंद)',
      en: 'Tap water, Well, Handpump (2011 Record)',
      hi: 'नल का पानी, कुआँ, हैंडपंप (२०११ अभिलेख)',
    },
  },
  {
    id: 'drainage',
    item: { mr: 'सांडपाणी व्यवस्था', en: 'Drainage System', hi: 'जल निकासी व्यवस्था' },
    record: {
      mr: 'उघडी गटार (२०११ नोंद)',
      en: 'Open Drainage (2011 Record)',
      hi: 'खुली नाली (२०११ अभिलेख)',
    },
  },
  {
    id: 'irrigation',
    item: { mr: 'सिंचनाखालील क्षेत्र', en: 'Irrigated Area', hi: 'सिंचित क्षेत्र' },
    record: {
      mr: '३०१ हेक्टर (२०११ नोंद)',
      en: '301 Hectares (2011 Record)',
      hi: '३०१ हेक्टेयर (२०११ अभिलेख)',
    },
  },
  {
    id: 'power',
    item: { mr: 'कृषी वीज पुरवठा (जुनी नोंद)', en: 'Agricultural Power Supply (Old Record)', hi: 'कृषि बिजली आपूर्ति (पुराना अभिलेख)' },
    record: {
      mr: 'उन्हाळ्यात १६ तास, हिवाळ्यात १८ तास (जुनी नोंद)',
      en: '16 hours in Summer, 18 hours in Winter (Old Record)',
      hi: 'गर्मियों में १६ घंटे, सर्दियों में १८ घंटे (पुराना अभिलेख)',
    },
  },
];
