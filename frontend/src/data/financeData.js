export const FINANCE_SUMMARY = [
  {
    id: 'total-grant',
    label: { mr: 'एकूण प्राप्त अनुदान (२०२५–२६)', en: 'Total Grants Received (2025–26)' },
    value: { mr: '₹ ४८,५०,००० (नमुना)', en: '₹ 48,50,000 (Sample)' },
    tone: 'navy',
  },
  {
    id: 'total-spent',
    label: { mr: 'एकूण झालेला खर्च', en: 'Total Expenditure' },
    value: { mr: '₹ ३६,२०,००० (नमुना)', en: '₹ 36,20,000 (Sample)' },
    tone: 'emerald',
  },
  {
    id: 'balance-fund',
    label: { mr: 'शिल्लक निधी', en: 'Available Balance' },
    value: { mr: '₹ १२,३०,००० (नमुना)', en: '₹ 12,30,000 (Sample)' },
    tone: 'amber',
  },
  {
    id: 'audit-status',
    label: { mr: 'लेखापरीक्षण स्थिती', en: 'Audit Status' },
    value: { mr: 'पूर्ण (नमुना नोंद)', en: 'Completed (Sample)' },
    tone: 'indigo',
  },
];

export const FIFTEENTH_FC_ROWS = [
  {
    id: 'fc-tied',
    head: { mr: '१५ वा वित्त आयोग (बांधील निधी — पाणी व स्वच्छता)', en: '15th Finance Commission (Tied — Water & Sanitation)' },
    received: { mr: '₹ १८,००,०००', en: '₹ 18,00,000' },
    spent: { mr: '₹ १४,१०,०००', en: '₹ 14,10,000' },
    balance: { mr: '₹ ३,९०,०००', en: '₹ 3,90,000' },
  },
  {
    id: 'fc-untied',
    head: { mr: '१५ वा वित्त आयोग (अबांधील निधी — रस्ते व मूलभूत सुविधा)', en: '15th Finance Commission (Untied — Roads & Amenities)' },
    received: { mr: '₹ १२,००,०००', en: '₹ 12,00,000' },
    spent: { mr: '₹ ९,६०,०००', en: '₹ 9,60,000' },
    balance: { mr: '₹ २,४०,०००', en: '₹ 2,40,000' },
  },
  {
    id: 'gp-own-fund',
    head: { mr: 'ग्रामपंचायत स्वनिधी (घरपट्टी व पाणीपट्टी)', en: 'Gram Panchayat Own Fund (House & Water Tax)' },
    received: { mr: '₹ ११,५०,०००', en: '₹ 11,50,000' },
    spent: { mr: '₹ ८,००,०००', en: '₹ 8,00,000' },
    balance: { mr: '₹ ३,५०,०००', en: '₹ 3,50,000' },
  },
  {
    id: 'state-grant',
    head: { mr: 'राज्य शासन विकास अनुदान व इतर योजना', en: 'State Development Grants & Other Schemes' },
    received: { mr: '₹ ७,००,०००', en: '₹ 7,00,000' },
    spent: { mr: '₹ ४,५०,०००', en: '₹ 4,50,000' },
    balance: { mr: '₹ २,५०,०००', en: '₹ 2,50,000' },
  },
];

export const TAX_COLLECTION_INFO = [
  {
    id: 'house-tax',
    title: { mr: 'घरपट्टी वसुली माहिती', en: 'House Tax Collection Summary' },
    demand: { mr: '₹ ७,२०,०००', en: '₹ 7,20,000' },
    collected: { mr: '₹ ६,१५,००० (८५.४%)', en: '₹ 6,15,000 (85.4%)' },
  },
  {
    id: 'water-tax',
    title: { mr: 'पाणीपट्टी वसुली माहिती', en: 'Water Tax Collection Summary' },
    demand: { mr: '₹ ५,४०,०००', en: '₹ 5,40,000' },
    collected: { mr: '₹ ४,७५,००० (८७.९%)', en: '₹ 4,75,000 (87.9%)' },
  },
];

export const AUDIT_AND_WORKS_EXPENSE = [
  {
    id: 'rep-budget',
    title: { mr: 'वार्षिक अंदाजपत्रक व जमा-खर्च २०२५–२६ (नमुना)', en: 'Annual Budget & Income-Expenditure 2025–26 (Sample)' },
    category: { mr: 'अंदाजपत्रक', en: 'Budget' },
    amount: { mr: '₹ ४८,५०,०००', en: '₹ 48,50,000' },
  },
  {
    id: 'rep-audit',
    title: { mr: 'ग्रामपंचायत लेखापरीक्षण (Audit) अहवाल २०२४–२५', en: 'Gram Panchayat Audit Report 2024–25' },
    category: { mr: 'लेखापरीक्षण', en: 'Audit Report' },
    amount: { mr: 'प्रमाणित (नमुना)', en: 'Certified (Sample)' },
  },
  {
    id: 'rep-works',
    title: { mr: 'विकासकामांनुसार खर्च विवरण (रस्ते, गटार, पाणी, दिवाबत्ती)', en: 'Development Works Expense Breakdown (Roads, Drainage, Water, Lights)' },
    category: { mr: 'विकासकामे खर्च', en: 'Works Expense' },
    amount: { mr: '₹ ३६,२०,०००', en: '₹ 36,20,000' },
  },
];
