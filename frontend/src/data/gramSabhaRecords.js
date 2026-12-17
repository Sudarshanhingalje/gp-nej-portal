export const GRAM_SABHA_YEARS = [2022, 2023, 2024, 2025, 2026];

const SECRETARY = { mr: 'मा. श्रीम. एस. एस. शेळके (ग्रामविकास अधिकारी)', en: 'Smt. S. S. Shelke (VDO)' };
const SARPANCH = { mr: 'मा. सौ. दिपाली सदाशिव गोंधळी (सरपंच)', en: 'Smt. Dipali Sadashiv Gondhali (Sarpanch)' };
const UPASARPANCH = { mr: 'मा. श्री. मनोज धोंडीराम कांबळे (उपसरपंच)', en: 'Shri. Manoj Dhondiram Kamble (Upasarpanch)' };

const REGULAR_TEMPLATES = [
  {
    shortDate: { mr: '२६ जानेवारी', en: '26 Jan' },
    title: { mr: 'प्रजासत्ताक दिन ग्रामसभा', en: 'Republic Day Gram Sabha' },
    chairperson: SARPANCH,
    viceChairperson: UPASARPANCH,
    points: {
      mr: ['गावातील पाणीपुरवठ्याचा आढावा', 'घरकुल योजनेसाठी पात्र लाभार्थ्यांची यादी', 'स्वच्छता मोहिमेचे नियोजन'],
      en: ['Review of village water supply', 'Eligible beneficiaries list for housing scheme', 'Cleanliness drive planning'],
    },
    resolutions: {
      mr: ['गटार दुरुस्तीचा ठराव मंजूर', 'घरकुल यादीला मान्यता'],
      en: ['Drainage repair resolution approved', 'Housing beneficiary list approved'],
    },
  },
  {
    shortDate: { mr: '१ मे', en: '1 May' },
    title: { mr: 'महाराष्ट्र दिन ग्रामसभा', en: 'Maharashtra Day Gram Sabha' },
    chairperson: UPASARPANCH,
    viceChairperson: SARPANCH,
    points: {
      mr: ['मागील सभेच्या ठरावांची अंमलबजावणी', 'पावसाळ्यापूर्वी नाले सफाई', 'वृक्षारोपण मोहीम'],
      en: ['Implementation of previous resolutions', 'Pre-monsoon drain cleaning', 'Tree plantation drive'],
    },
    resolutions: {
      mr: ['नाले सफाईस मंजुरी', '५०० रोपे लावण्याचा ठराव'],
      en: ['Drain cleaning approved', 'Resolution to plant 500 saplings'],
    },
  },
  {
    shortDate: { mr: '१५ ऑगस्ट', en: '15 Aug' },
    title: { mr: 'स्वातंत्र्य दिन ग्रामसभा', en: 'Independence Day Gram Sabha' },
    chairperson: { mr: 'सभेत निवडलेले अध्यक्ष', en: 'Elected Meeting Chairperson' },
    viceChairperson: UPASARPANCH,
    points: {
      mr: ['वार्षिक जमाखर्च व लेखापरीक्षण अहवाल', 'रस्ते दुरुस्ती', 'पथदिवे बसवणे'],
      en: ['Annual accounts & audit report', 'Road repairs', 'Street light installation'],
    },
    resolutions: {
      mr: ['जमाखर्चास मान्यता', 'पथदिव्यांसाठी निधीचा ठराव'],
      en: ['Annual accounts approved', 'Funds sanctioned for street lights'],
    },
  },
  {
    shortDate: { mr: '२ ऑक्टोबर', en: '2 Oct' },
    title: { mr: 'गांधी जयंती ग्रामसभा', en: 'Gandhi Jayanti Gram Sabha' },
    chairperson: SARPANCH,
    viceChairperson: UPASARPANCH,
    points: {
      mr: ['स्वच्छ गाव मोहीम', 'महिला बचत गटांसाठी सूचना', 'शाळा परिसर सुशोभीकरण'],
      en: ['Clean Village campaign', 'Guidelines for Women SHGs', 'School campus beautification'],
    },
    resolutions: {
      mr: ['बचत गट भवनाची मागणी शासनाकडे', 'स्वच्छता समिती नेमण्याचा ठराव'],
      en: ['Request to Govt for SHG Bhavan', 'Resolution to form Cleanliness Committee'],
    },
  },
];

const ATTENDANCE_BY_YEAR = {
  2022: [168, 141, 190, 160],
  2023: [172, 150, 195, 158],
  2024: [180, 155, 198, 170],
  2025: [149, 138, 176, 165],
  2026: [182, 154, 201, 176],
};

const EXTRA_MEETINGS = [
  {
    year: 2024,
    shortDate: { mr: '१२ डिसेंबर', en: '12 Dec' },
    title: { mr: 'विशेष ग्रामसभा – पाणी योजना', en: 'Special Gram Sabha – Water Scheme' },
    type: { mr: 'विशेष (अतिरिक्त) ग्रामसभा', en: 'Special (Extra) Gram Sabha' },
    chairperson: SARPANCH,
    viceChairperson: UPASARPANCH,
    attendance: 143,
    secretary: SECRETARY,
    isExtra: true,
    points: {
      mr: ['नवीन पाणी योजनेचा आराखडा', 'निधीची उपलब्धता'],
      en: ['New water supply scheme blueprint', 'Availability of funds'],
    },
    resolutions: {
      mr: ['पाणी योजना प्रस्तावास मान्यता'],
      en: ['Water supply scheme proposal approved'],
    },
  },
];

export const GRAM_SABHA_RECORDS = GRAM_SABHA_YEARS.flatMap((year) => {
  const regular = REGULAR_TEMPLATES.map((tpl, idx) => ({
    id: `gs-${year}-${idx + 1}`,
    year,
    shortDate: tpl.shortDate,
    title: tpl.title,
    type: { mr: 'नियमित ग्रामसभा', en: 'Regular Gram Sabha' },
    chairperson: tpl.chairperson,
    viceChairperson: tpl.viceChairperson,
    attendance: ATTENDANCE_BY_YEAR[year]?.[idx] ?? 150,
    secretary: SECRETARY,
    isExtra: false,
    points: tpl.points,
    resolutions: tpl.resolutions,
  }));

  const extras = EXTRA_MEETINGS.filter((m) => m.year === year).map((m, idx) => ({
    ...m,
    id: `gs-${year}-extra-${idx + 1}`,
  }));

  return [...regular, ...extras];
}).map((rec, index) => ({ ...rec, entryNo: index + 1 }));
