export const NOTICE_CATEGORIES = [
  { id: 'all', label: { mr: 'सर्व', en: 'All' } },
  { id: 'gramsabha', label: { mr: 'ग्रामसभा व इतिवृत्त', en: 'Gram Sabha & Minutes' } },
  { id: 'gr', label: { mr: 'शासकीय निर्णय (GR)', en: 'Government Resolutions (GR)' } },
  { id: 'circular', label: { mr: 'परिपत्रके', en: 'Circulars' } },
  { id: 'mahasatta', label: { mr: 'महासत्ता व घोषणा', en: 'Announcements' } },
  { id: 'public', label: { mr: 'कार्यक्रम व सार्वजनिक सूचना', en: 'Programs & Public Notices' } },
];

export function getFinancialYearBounds(referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const startYear = month >= 3 ? year : year - 1;
  return {
    start: new Date(startYear, 3, 1, 0, 0, 0, 0),
    end: new Date(startYear + 1, 2, 31, 23, 59, 59, 999),
    label: {
      mr: `${startYear}–${String(startYear + 1).slice(-2)} (१ एप्रिल – ३१ मार्च)`,
      en: `FY ${startYear}–${String(startYear + 1).slice(-2)} (1 Apr – 31 Mar)`,
    },
  };
}

export function isBackupReminderWindow(referenceDate = new Date()) {
  const month = referenceDate.getMonth();
  const day = referenceDate.getDate();
  return month === 2 && day >= 25 && day <= 31;
}

export function splitNoticesByLifecycle(notices, referenceDate = new Date()) {
  const fy = getFinancialYearBounds(referenceDate);
  const sorted = [...notices].sort((a, b) => new Date(b.date) - new Date(a.date));
  const active = [];
  const backup = [];

  for (const item of sorted) {
    const start = new Date(item.date);
    if (Number.isNaN(start.getTime())) continue;
    const months = Number(item.durationMonths) > 0 ? Number(item.durationMonths) : 1;
    const expiry = new Date(start);
    expiry.setMonth(expiry.getMonth() + months);

    if (referenceDate < expiry) {
      active.push(item);
    } else if (expiry >= fy.start) {
      backup.push(item);
    }
  }

  return { active, backup, fy };
}

export const QUARTERLY_NOTICES = [
  {
    id: 'qn-1',
    quarter: { mr: 'तिमाही ३ (ऑक्टो–डिसें २०२६)', en: 'Q3 (Oct–Dec 2026)' },
    category: 'gramsabha',
    durationMonths: 3,
    refNo: 'GP-NEJ/GS/2026/04',
    date: '2026-10-02',
    title: {
      mr: 'ग्रामसभा नोटीस व २ ऑक्टोबर ग्रामसभा इतिवृत्त (नमुना)',
      en: 'Gram Sabha Notice & 2 October Gram Sabha Minutes (Sample)',
    },
    dept: { mr: 'ग्रामपंचायत मौजे नेज-शिवपुरी', en: 'Gram Panchayat Mauje Nej-Shivpuri' },
    portalUrl: 'https://egramswaraj.gov.in/',
  },
  {
    id: 'qn-2',
    quarter: { mr: 'तिमाही ३ (ऑक्टो–डिसें २०२६)', en: 'Q3 (Oct–Dec 2026)' },
    category: 'gr',
    durationMonths: 3,
    refNo: 'RDD-GR/2026/15FC',
    date: '2026-10-15',
    title: {
      mr: 'महाराष्ट्र शासन ग्रामविकास विभाग — १५ वा वित्त आयोग व समृद्ध पंचायत राज अभियान GR',
      en: 'Maharashtra RDD — 15th Finance Commission & Samruddha Panchayat Raj Abhiyan GR',
    },
    dept: { mr: 'ग्रामविकास विभाग, महाराष्ट्र शासन', en: 'Rural Development Dept, Maharashtra' },
    portalUrl: 'https://gr.maharashtra.gov.in/',
  },
  {
    id: 'qn-3',
    quarter: { mr: 'तिमाही ३ (ऑक्टो–डिसें २०२६)', en: 'Q3 (Oct–Dec 2026)' },
    category: 'circular',
    durationMonths: 3,
    refNo: 'ZP-KOL/2026/SWM',
    date: '2026-11-01',
    title: {
      mr: 'स्वच्छ भारत मिशन (ग्रामीण) घनकचरा व प्लास्टिक बंदी परिपत्रक (नमुना)',
      en: 'Swachh Bharat Mission (G) Solid Waste & Plastic Ban Circular (Sample)',
    },
    dept: { mr: 'जिल्हा परिषद कोल्हापूर', en: 'Zilla Parishad Kolhapur' },
    portalUrl: 'https://www.zpkolhapur.gov.in/',
  },
  {
    id: 'qn-4',
    quarter: { mr: 'तिमाही ३ (ऑक्टो–डिसें २०२६)', en: 'Q3 (Oct–Dec 2026)' },
    category: 'mahasatta',
    durationMonths: 3,
    refNo: 'GP-NEJ/TAX/2026',
    date: '2026-11-10',
    title: {
      mr: 'वार्षिक घरपट्टी व पाणीपट्टी भरणा व महासत्ता / ग्रामविकास घोषणा (नमुना)',
      en: 'Annual House & Water Tax Payment & Village Development Announcement (Sample)',
    },
    dept: { mr: 'ग्रामपंचायत कर विभाग', en: 'Gram Panchayat Tax Dept' },
    portalUrl: '',
  },
  {
    id: 'qn-5',
    quarter: { mr: 'तिमाही ३ (ऑक्टो–डिसें २०२६)', en: 'Q3 (Oct–Dec 2026)' },
    category: 'public',
    refNo: 'GP-NEJ/PROG/2026',
    date: '2026-12-01',
    title: {
      mr: 'गावातील आरोग्य शिबिर, लसीकरण व सार्वजनिक पाणीपुरवठा वेळापत्रक सूचना (नमुना)',
      en: 'Village Health Camp, Immunization & Public Water Supply Schedule Notice (Sample)',
    },
    dept: { mr: 'आरोग्य व पाणीपुरवठा समिती', en: 'Health & Water Supply Committee' },
    portalUrl: '',
  },
];
