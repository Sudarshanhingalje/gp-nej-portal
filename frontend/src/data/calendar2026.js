export const CALENDAR_YEAR = 2026;

export const CALENDAR_TYPES = [
  { id: 'all', label: { mr: 'सर्व नोंदी', en: 'All' }, color: '#B45309' },
  { id: 'holiday', label: { mr: 'सार्वजनिक सुट्टी', en: 'Public Holiday' }, color: '#DC2626' },
  { id: 'gramsabha', label: { mr: 'ग्रामसभा', en: 'Gram Sabha' }, color: '#15803D' },
  { id: 'program', label: { mr: 'सार्वजनिक कार्यक्रम / ग्रामकार्य', en: 'Public Program' }, color: '#2563EB' },
  { id: 'notice', label: { mr: 'सूचना', en: 'Notice' }, color: '#7C3AED' },
  { id: 'dinvishesh', label: { mr: 'दिनविशेष', en: 'Special Day' }, color: '#D97706' },
];

export const EVENT_COLOR_MAP = {
  holiday: { hex: '#DC2626', pill: 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]', dot: 'bg-[#DC2626]' },
  gramsabha: { hex: '#15803D', pill: 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]', dot: 'bg-[#15803D]' },
  program: { hex: '#2563EB', pill: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]', dot: 'bg-[#2563EB]' },
  notice: { hex: '#7C3AED', pill: 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]', dot: 'bg-[#7C3AED]' },
  dinvishesh: { hex: '#B45309', pill: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]', dot: 'bg-[#F59E0B]' },
};

export const MONTHS_DATA = [
  { mr: 'जानेवारी', en: 'January', days: 31 },
  { mr: 'फेब्रुवारी', en: 'February', days: 28 },
  { mr: 'मार्च', en: 'March', days: 31 },
  { mr: 'एप्रिल', en: 'April', days: 30 },
  { mr: 'मे', en: 'May', days: 31 },
  { mr: 'जून', en: 'June', days: 30 },
  { mr: 'जुलै', en: 'July', days: 31 },
  { mr: 'ऑगस्ट', en: 'August', days: 31 },
  { mr: 'सप्टेंबर', en: 'September', days: 30 },
  { mr: 'ऑक्टोबर', en: 'October', days: 31 },
  { mr: 'नोव्हेंबर', en: 'November', days: 30 },
  { mr: 'डिसेंबर', en: 'December', days: 31 },
];

export const WEEKDAYS_SHORT = {
  mr: ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरू', 'शुक्र', 'शनि'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

export const WEEKDAYS_FULL = {
  mr: ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

const ev = (date, type, mr, en, extra = {}) => ({
  id: `${date}-${type}-${en.slice(0, 8).replace(/\s+/g, '')}`,
  date,
  type,
  title: { mr, en },
  time: extra.time || { mr: 'कार्यालयीन वेळ / दिवसभर', en: 'Office Hours / Full Day' },
  location: extra.location || { mr: 'ग्रामपंचायत कार्यालय, मौजे नेज-शिवपुरी', en: 'GP Office, Mauje Nej-Shivpuri' },
  organizer: extra.organizer || { mr: 'ग्रामपंचायत नेज-शिवपुरी', en: 'Gram Panchayat Nej-Shivpuri' },
  desc: extra.desc || { mr, en },
  noticePdf: Boolean(extra.noticePdf),
  to: extra.to || '',
  contact: extra.contact || '',
  status: extra.status || { mr: 'नियोजित', en: 'Scheduled' },
  updatedAt: extra.updatedAt || '2026-12-20',
});

export const CALENDAR_EVENTS_2026 = [
  ev('2026-01-19', 'notice', 'ग्रामसभा पूर्वसूचना', 'Gram Sabha 7-Day Notice', {
    time: { mr: 'सकाळी १०:०० वा.', en: '10:00 AM' },
    organizer: { mr: 'ग्रामपंचायत सचिव व सूचना विभाग', en: 'GP Secretary & Notice Dept' },
    desc: { mr: '२६ जानेवारीच्या ग्रामसभेसाठी ७ दिवस आधी जाहीर सूचना व विषयपत्रिका प्रसिद्धी.', en: 'Mandatory 7-day public notice and agenda for 26 Jan Gram Sabha.' },
    noticePdf: true, to: '/notices', contact: '9096074799',
  }),
  ev('2026-01-26', 'gramsabha', 'प्रजासत्ताक दिन ग्रामसभा', 'Republic Day Gram Sabha', {
    time: { mr: 'सकाळी १०:३० ते दु. १:०० वा.', en: '10:30 AM – 1:00 PM' },
    location: { mr: 'ग्रामपंचायत सभागृह, नेज', en: 'GP Hall, Nej' },
    desc: { mr: 'अनिवार्य ग्रामसभा — वैयक्तिक लाभार्थी योजना निवड व विकासकामे आढावा.', en: 'Mandatory Gram Sabha — beneficiary selection & development review.' },
    noticePdf: true, to: '/gram-sabha', contact: '9096074799', status: { mr: 'पूर्ण', en: 'Completed' },
  }),
  ev('2026-01-26', 'holiday', 'प्रजासत्ताक दिन सुट्टी', 'Republic Day Holiday', {
    organizer: { mr: 'महाराष्ट्र शासन (सामान्य प्रशासन)', en: 'Govt. of Maharashtra (GAD)' },
    desc: { mr: 'राष्ट्रीय सण व महाराष्ट्र शासन सार्वजनिक सुट्टी — कार्यालय बंद.', en: 'National Holiday — Government offices closed.' },
  }),
  ev('2026-02-15', 'holiday', 'महाशिवरात्री', 'Mahashivratri', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-02-19', 'holiday', 'शिवजयंती सुट्टी', 'Shivaji Maharaj Jayanti', { desc: { mr: 'छत्रपती शिवाजी महाराज जयंती — सार्वजनिक सुट्टी.', en: 'State Public Holiday.' } }),
  ev('2026-03-03', 'holiday', 'धुलिवंदन (होळी)', 'Holi (Dhulivandan)', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-03-08', 'gramsabha', 'महिला दिन व महिला सभा', 'Women’s Day Mahila Sabha', {
    time: { mr: 'सकाळी ११:०० ते दु. १:३० वा.', en: '11:00 AM – 1:30 PM' },
    organizer: { mr: 'महिला व बालकल्याण समिती', en: 'Women & Child Welfare Committee' },
    desc: { mr: 'उमेद महिला बचत गट सक्षमीकरण व महिला कल्याण विषयक विशेष सभा.', en: 'Special Mahila Sabha on Umed SHGs and women welfare.' },
    to: '/samruddha-panchayat',
  }),
  ev('2026-03-19', 'holiday', 'गुढीपाडवा', 'Gudhi Padwa', { desc: { mr: 'मराठी नववर्षारंभ व शासकीय सुट्टी.', en: 'Marathi New Year & Public Holiday.' } }),
  ev('2026-03-21', 'holiday', 'रमजान ईद', 'Ramzan-Id', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-03-22', 'dinvishesh', 'जागतिक जल दिन मोहीम', 'World Water Day Drive', {
    time: { mr: 'सकाळी ९:०० ते १२:०० वा.', en: '9:00 AM – 12:00 PM' },
    organizer: { mr: 'पाणीपुरवठा व स्वच्छता समिती', en: 'Water & Sanitation Committee' },
    desc: { mr: 'जलस्रोत स्वच्छता, पाणी गुणवत्ता तपासणी व पाणी बचत जनजागृती.', en: 'Water source cleaning and conservation awareness.' },
    to: '/facilities/water',
  }),
  ev('2026-03-26', 'holiday', 'रामनवमी', 'Ram Navami', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-03-28', 'notice', 'आर्थिक वर्ष लेखे व बॅकअप', 'FY Closing & Notice Backup', {
    organizer: { mr: 'लेखा व कर विभाग', en: 'Accounts & Tax Dept' },
    desc: { mr: '३१ मार्चपूर्वी वार्षिक घरपट्टी/पाणीपट्टी वसुली व आर्थिक वर्ष नोंदी पूर्ण करणे.', en: 'Annual tax closure and financial year backup before 31 March.' },
    to: '/gp/finance',
  }),
  ev('2026-03-31', 'holiday', 'महावीर जन्मकल्याणक', 'Mahavir Janmakalyanak', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-04-01', 'program', 'नवीन आर्थिक वर्ष प्रारंभ', 'New Financial Year Begins', { desc: { mr: 'ग्रामपंचायत नवीन अंदाजपत्रक व वार्षिक कर आकारणी प्रारंभ.', en: 'New GP annual budget and tax cycle begins.' }, to: '/gp/finance' }),
  ev('2026-04-03', 'holiday', 'गुड फ्रायडे', 'Good Friday', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-04-14', 'holiday', 'डॉ. आंबेडकर जयंती', 'Dr. Ambedkar Jayanti', { desc: { mr: 'अभिवादन कार्यक्रम व शासकीय सुट्टी.', en: 'State Public Holiday.' } }),
  ev('2026-04-24', 'dinvishesh', 'राष्ट्रीय पंचायत राज दिन', 'Panchayati Raj Day', {
    time: { mr: 'सकाळी १०:३० वा.', en: '10:30 AM' },
    desc: { mr: 'मुख्यमंत्री समृद्ध पंचायत राज अभियान व GPDP विकास आराखडा आढावा.', en: 'Samruddha Panchayat Raj Abhiyan & GPDP review.' },
    to: '/samruddha-panchayat',
  }),
  ev('2026-05-01', 'gramsabha', 'महाराष्ट्र दिन ग्रामसभा', 'Maharashtra Din Gram Sabha', {
    time: { mr: 'सकाळी १०:०० ते दु. १:०० वा.', en: '10:00 AM – 1:00 PM' },
    desc: { mr: '१ मे अनिवार्य ग्रामसभा — मागील वर्षाचे लेखे व विकासकामे मंजुरी.', en: '1 May mandatory Gram Sabha — annual accounts & GPDP approval.' },
    noticePdf: true, to: '/gram-sabha', contact: '9096074799',
  }),
  ev('2026-05-01', 'holiday', 'महाराष्ट्र दिन व बुद्ध पौर्णिमा', 'Maharashtra Din & Buddha Pournima', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-05-28', 'holiday', 'बकरी ईद', 'Bakri ID', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-06-05', 'program', 'पर्यावरण दिन वृक्षारोपण', 'World Environment Day Drive', {
    time: { mr: 'सकाळी ८:३० ते ११:३० वा.', en: '8:30 AM – 11:30 AM' },
    organizer: { mr: 'ग्रामपंचायत व शालेय समिती', en: 'GP & School Committee' },
    desc: { mr: 'गाव परिसर, शाळा व रस्त्यांच्या दुतर्फा देशी वृक्षारोपण व संगोपन.', en: 'Native tree plantation across village roads and schools.' },
    to: '/samruddha-panchayat',
  }),
  ev('2026-06-15', 'program', 'खरीप पीक व विमा सल्ला', 'Kharif Crop & Insurance Camp', {
    organizer: { mr: 'कृषी विकास समिती', en: 'Agriculture Development Committee' },
    desc: { mr: 'ऊस, सोयाबीन, भुईमूग पिकांचे खरीप नियोजन व प्रधानमंत्री पीक विमा मार्गदर्शन.', en: 'Kharif planning and PMFBY crop insurance guidance.' },
    to: '/farmers',
  }),
  ev('2026-06-26', 'holiday', 'मोहरम', 'Muharram', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-07-15', 'program', 'पावसाळी स्वच्छता मोहीम', 'Monsoon Sanitation Drive', {
    organizer: { mr: 'आरोग्य व स्वच्छता समिती', en: 'Health & Sanitation Committee' },
    desc: { mr: 'गटार स्वच्छता, जंतनाशक फवारणी व साथीचे रोग प्रतिबंध मोहीम.', en: 'Drainage cleaning, disinfection & monsoon health drive.' },
    to: '/facilities/sanitation',
  }),
  ev('2026-08-08', 'notice', '१५ ऑगस्ट ग्रामसभा सूचना', '15 Aug Gram Sabha Notice', {
    desc: { mr: '१५ ऑगस्टच्या ग्रामसभेसाठी जाहीर सूचना व दवंडी.', en: '7-day public notice for Independence Day Gram Sabha.' },
    noticePdf: true, to: '/notices',
  }),
  ev('2026-08-15', 'gramsabha', 'स्वातंत्र्य दिन ग्रामसभा', 'Independence Day Gram Sabha', {
    time: { mr: 'सकाळी १०:३० वा.', en: '10:30 AM' },
    desc: { mr: 'स्वातंत्र्य दिन ध्वजारोहण व अनिवार्य ग्रामसभा — योजना व विकासकामांचा आढावा.', en: 'Flag hoisting & Gram Sabha reviewing village schemes.' },
    noticePdf: true, to: '/gram-sabha', contact: '9096074799',
  }),
  ev('2026-08-15', 'holiday', 'स्वातंत्र्य दिन व पारशी नववर्ष', 'Independence Day & Parsi New Year', { desc: { mr: 'राष्ट्रीय सुट्टी — शासकीय कार्यालय बंद.', en: 'National Holiday.' } }),
  ev('2026-08-26', 'holiday', 'ईद-ए-मिलाद', 'Id-E-Milad', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-09-14', 'holiday', 'श्री गणेश चतुर्थी', 'Ganesh Chaturthi', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-09-25', 'notice', '२ ऑक्टोबर ग्रामसभा सूचना', '2 Oct Gram Sabha Notice', {
    desc: { mr: '२ ऑक्टोबरच्या ग्रामसभेसाठी जाहीर सूचना व अजेंडा प्रसिद्धी.', en: '7-day notice and agenda for 2 Oct Gram Sabha.' },
    noticePdf: true, to: '/notices',
  }),
  ev('2026-09-27', 'dinvishesh', 'ग्रामपंचायत नेज स्थापना दिन', 'GP Nej Foundation Day', {
    desc: { mr: '२७ सप्टेंबर १९५३ — ग्रामपंचायत मौजे नेज-शिवपुरी स्थापना वर्धापन दिन.', en: 'Commemorating GP Mauje Nej-Shivpuri establishment on 27 Sept 1953.' },
    to: '/history',
  }),
  ev('2026-10-02', 'gramsabha', 'गांधी जयंती ग्रामसभा', 'Gandhi Jayanti Gram Sabha', {
    time: { mr: 'सकाळी १०:३० ते दु. १:०० वा.', en: '10:30 AM – 1:00 PM' },
    desc: { mr: 'स्वच्छ गाव श्रमदान व अनिवार्य ग्रामसभा बैठक.', en: 'Clean village Shramdan & mandatory Gram Sabha.' },
    noticePdf: true, to: '/gram-sabha', contact: '9096074799',
  }),
  ev('2026-10-02', 'holiday', 'महात्मा गांधी जयंती', 'Mahatma Gandhi Jayanti', { desc: { mr: 'राष्ट्रीय सुट्टी.', en: 'National Holiday.' } }),
  ev('2026-10-20', 'holiday', 'दसरा (विजयादशमी)', 'Dasara (Vijayadashmi)', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-11-08', 'holiday', 'दिवाळी (लक्ष्मीपूजन)', 'Diwali (Laxmi Pujan)', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-11-09', 'holiday', 'दिवाळी (बलिप्रतिपदा)', 'Diwali (Bali Pratipada)', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-11-10', 'notice', 'वार्षिक कर भरणा सूचना', 'Annual Tax Drive Notice', {
    organizer: { mr: 'ग्रामपंचायत कर विभाग', en: 'GP Tax Department' },
    desc: { mr: 'QR कोडद्वारे सुलभ घरपट्टी व पाणीपट्टी भरणा व थकबाकी वसुली मोहीम.', en: 'House and water tax payment drive via official GP QR code.' },
    noticePdf: true, to: '/services/tax', contact: '9096074799',
  }),
  ev('2026-11-11', 'holiday', 'भाऊबीज (GP विशेष सुट्टी)', 'Bhaubeej (GP Special Holiday)', {
    desc: { mr: 'महाराष्ट्र शासन परिपत्रकानुसार ग्रामपंचायत, जि.प. व पं.स. कार्यालयांना सुट्टी.', en: 'Special Maharashtra Govt holiday for Gram Panchayats.' },
  }),
  ev('2026-11-23', 'holiday', 'गुरु नानक जयंती', 'Guru Nanak Jayanti', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
  ev('2026-12-01', 'program', 'आरोग्य शिबिर व लसीकरण', 'Village Health & Immunization Camp', {
    time: { mr: 'सकाळी ९:३० ते दु. २:०० वा.', en: '9:30 AM – 2:00 PM' },
    location: { mr: 'प्राथमिक आरोग्य उपकेंद्र, नेज', en: 'Primary Health Sub-Centre, Nej' },
    organizer: { mr: 'आरोग्य व पाणीपुरवठा समिती', en: 'Health & Water Committee' },
    desc: { mr: 'गावस्तरीय मोफत आरोग्य तपासणी शिबिर व लसीकरण मोहीम.', en: 'Village health check-up and immunization camp.' },
    noticePdf: true, to: '/facilities/health', contact: '9096074799',
  }),
  ev('2026-12-25', 'holiday', 'ख्रिसमस (नाताळ)', 'Christmas', { desc: { mr: 'महाराष्ट्र शासन सार्वजनिक सुट्टी.', en: 'Maharashtra Govt. Public Holiday.' } }),
];
