export const CHATBOT_UI = {
  name: {
    mr: 'नेजमित्र',
    en: 'NejMitra',
  },
  subtitle: {
    mr: 'ग्रामपंचायत सेवा सहाय्यक',
    en: 'Gram Panchayat Service Assistant',
  },
  regionLabel: {
    mr: 'नेजमित्र ग्रामपंचायत सहाय्य',
    en: 'NejMitra Gram Panchayat Help',
  },
  openLabel: {
    mr: 'नेजमित्र उघडा',
    en: 'Open NejMitra',
  },
  closeLabel: {
    mr: 'नेजमित्र बंद करा',
    en: 'Close NejMitra',
  },
  bubblePrefix: {
    mr: 'नमस्कार, मी तुमचा ',
    en: 'Hello, I am your ',
  },
  bubbleSuffix: {
    mr: ' काही माहिती हवी असल्यास मला विचारा!',
    en: ' Ask me if you need any information!',
  },
  welcome: {
    mr: 'नमस्कार! सूचना, कर भरणा, दाखले, योजना किंवा ग्रामपंचायत संपर्काबद्दल विचारा.',
    en: 'Hello! Ask about notices, tax payment, certificates, schemes, or Gram Panchayat contact.',
  },
  commonHeading: {
    mr: 'सामान्य प्रश्न',
    en: 'Common Questions',
  },
  mainMenuHeading: {
    mr: 'मुख्य मेनू',
    en: 'Main Menu',
  },
  resetChat: {
    mr: 'चॅट पुन्हा सुरू करा',
    en: 'Restart Chat',
  },
  inputLabel: {
    mr: 'तुमचा प्रश्न',
    en: 'Your question',
  },
  inputPlaceholder: {
    mr: 'इथे प्रश्न लिहा…',
    en: 'Type your question here…',
  },
  sendLabel: {
    mr: 'प्रश्न पाठवा',
    en: 'Send question',
  },
  fallback: {
    text: {
      mr: 'या ठरावीक FAQ मध्ये उत्तर सापडले नाही. सूचना, कर भरणा, दाखले, योजना, विकासकामे किंवा संपर्क याबद्दल विचारा.',
      en: 'No exact FAQ match found. Please ask about notices, tax payment, certificates, schemes, works, or contact.',
    },
    label: {
      mr: 'संपर्क पान उघडा',
      en: 'Open Contact Page',
    },
    to: '/contact',
  },
};

export const CHATBOT_ANSWERS = [
  {
    keys: ['सूचना', 'नोटीस', 'परिपत्रक', 'notice', 'notices', 'circular'],
    text: {
      mr: 'ग्रामपंचायतीच्या नवीन सूचना आणि परिपत्रके सूचना फलकावर पाहता येतील.',
      en: 'Latest Gram Panchayat notices and circulars can be viewed on the Notice Board.',
    },
    label: { mr: 'सूचना फलक उघडा', en: 'Open Notice Board' },
    to: '/notices',
  },
  {
    keys: ['कर', 'घरपट्टी', 'पाणीपट्टी', 'tax', 'qr', 'bill', 'payment'],
    text: {
      mr: 'घरपट्टी आणि पाणीपट्टी ऑनलाइन भरण्यासाठी किंवा QR कोड पाहण्यासाठी कर भरणा विभाग उघडा.',
      en: 'Open the Tax Payment section to pay house tax and water tax online or scan the QR code.',
    },
    label: { mr: 'कर भरा विभाग', en: 'Open Tax Payment' },
    to: '/services/tax',
  },
  {
    keys: ['नळ', 'कनेक्शन', 'पाणी कनेक्शन', 'water connection', 'tap'],
    text: {
      mr: 'नवीन नळ कनेक्शन अर्जाची माहिती व नियम नळ कनेक्शन विभागात उपलब्ध आहेत.',
      en: 'Information and guidelines for a new water tap connection are available in the Water Connection section.',
    },
    label: { mr: 'नळ कनेक्शन पाहा', en: 'Water Connection' },
    to: '/services/water-connection',
  },
  {
    keys: ['माहितीचा अधिकार', 'माहिती अधिकार', 'rti', 'जनमाहिती', 'pio', 'right to information'],
    text: {
      mr: 'माहिती अधिकार अधिनियम २००५ अंतर्गत जनमाहिती अधिकारी, शुल्क आणि अर्ज प्रक्रिया माहितीचा अधिकार विभागात पहा.',
      en: 'Check PIO details, ₹10 fee rules, and application steps under the Right to Information Act, 2005.',
    },
    label: { mr: 'माहितीचा अधिकार पाहा', en: 'Open RTI Page' },
    to: '/services/rti',
  },
  {
    keys: ['कागदपत्र', 'दाखला', 'दाखले', 'अर्ज', 'फॉर्म', 'प्रमाणपत्र', 'certificate', 'form', 'document'],
    text: {
      mr: 'दाखल्यांचे नमुने, अर्ज आणि लागणाऱ्या कागदपत्रांसाठी फॉर्म व सेवा विभाग पाहा.',
      en: 'Check the Forms & Services section for application forms, templates, and required documents.',
    },
    label: { mr: 'फॉर्म आणि सेवा', en: 'Forms & Services' },
    to: '/services/forms',
  },
  {
    keys: ['सेवा', 'तक्रार', 'service', 'services', 'complaint'],
    text: {
      mr: 'ग्रामपंचायतीच्या सर्व नागरी सेवा सेवा विभागात उपलब्ध आहेत; तक्रारीसाठी संपर्क पानावर कार्यालयीन क्रमांक पहा.',
      en: 'All citizen services are listed in the Services section; for complaints, check office contact details on the Contact page.',
    },
    label: { mr: 'नागरी सेवा पाहा', en: 'View Services' },
    to: '/services',
  },
  {
    keys: ['योजना', 'शासकीय', 'लाभ', 'scheme', 'schemes', 'yojana'],
    text: {
      mr: 'उपलब्ध शासकीय योजनांची माहिती आणि अर्जाच्या सूचना योजना विभागात पाहा.',
      en: 'View details and eligibility for government schemes in the Schemes section.',
    },
    label: { mr: 'योजना पाहा', en: 'View Schemes' },
    to: '/schemes',
  },
  {
    keys: ['विकासकाम', 'काम', 'रस्ता', 'गटार', 'दिवा', 'work', 'works', 'development'],
    text: {
      mr: 'गावातील विकासकामांची सद्यस्थिती आणि उपलब्ध तपशील पाहण्यासाठी विकासकामे उघडा.',
      en: 'Open Development Works to check ongoing and completed village projects.',
    },
    label: { mr: 'विकासकामे पाहा', en: 'View Works' },
    to: '/works',
  },
  {
    keys: ['ग्रामसभा', 'बैठक', 'ठराव', 'gram sabha', 'sabha', 'meeting'],
    text: {
      mr: 'ग्रामसभा बैठकांची माहिती, ठराव आणि नोंदवही ग्रामसभा विभागात पाहता येईल.',
      en: 'Gram Sabha meeting records and resolutions are available in the Gram Sabha section.',
    },
    label: { mr: 'ग्रामसभा पाहा', en: 'Open Gram Sabha' },
    to: '/gram-sabha',
  },
  {
    keys: ['समृद्ध', 'अभियान', 'पंचायत राज', 'samruddha', 'abhiyan', 'बचत गट', 'श्रमदान'],
    text: {
      mr: 'मुख्यमंत्री समृद्ध पंचायत राज अभियानाचे ७ मुख्य घटक, प्रगती, श्रमदान व महिला बचत गट माहिती या पानावर पहा.',
      en: 'Explore the 7 pillars, Shramdan drives, and Women SHG details under CM Samruddha Panchayat Raj Abhiyan.',
    },
    label: { mr: 'समृद्ध पंचायत अभियान', en: 'Open Abhiyan Page' },
    to: '/samruddha-panchayat',
  },
  {
    keys: ['समिती', 'समित्या', 'सरपंच', 'पदाधिकारी', 'सदस्य', 'committee', 'sarpanch', 'official'],
    text: {
      mr: 'ग्रामपंचायतीच्या ११ समित्या आणि माननीय पदाधिकाऱ्यांची माहिती संबंधित विभागात आहे.',
      en: 'Details of the 11 Gram Panchayat committees and officials are available in the respective sections.',
    },
    label: { mr: 'समित्या पाहा', en: 'View Committees' },
    to: '/gp/committees',
  },
  {
    keys: ['मंदिर', 'धार्मिक', 'नकाशा', 'temple', 'temples', 'map'],
    text: {
      mr: 'नेज गावातील धार्मिक स्थळे आणि गाव नकाशा धार्मिक स्थळे व नकाशा विभागात पाहता येतील.',
      en: 'Explore temples, religious places, and village map details in the Temples section.',
    },
    label: { mr: 'धार्मिक स्थळे पाहा', en: 'View Temples' },
    to: '/facilities/temples',
  },
  {
    keys: ['संपर्क', 'फोन', 'वेळ', 'कार्यालय', 'पत्ता', 'contact', 'phone', 'office', 'time'],
    text: {
      mr: 'ग्रामपंचायत कार्यालयाचा पत्ता, वेळ आणि आपत्कालीन संपर्क क्रमांक संपर्क पानावर आहेत.',
      en: 'Gram Panchayat office address, timings, and emergency numbers are on the Contact page.',
    },
    label: { mr: 'संपर्क पान उघडा', en: 'Open Contact Page' },
    to: '/contact',
  },
];

export const CHATBOT_QUICK_QUESTIONS = [
  { mr: 'सूचना कुठे पाहू?', en: 'Where can I see notices?' },
  { mr: 'घरपट्टी व पाणीपट्टी कर कसा भरू?', en: 'How do I pay house & water tax?' },
  { mr: 'कागदपत्रे व दाखले कुठे मिळतील?', en: 'Where to find forms & certificates?' },
  { mr: 'शासकीय योजनांची माहिती द्या', en: 'Show government schemes' },
  { mr: 'कार्यालयाशी संपर्क कसा करू?', en: 'How to contact the office?' },
];

export const CHATBOT_MAIN_MENU = [
  { label: { mr: 'सूचना फलक', en: 'Notice Board' }, to: '/notices' },
  { label: { mr: 'कर भरणा', en: 'Tax Payment' }, to: '/services/tax' },
  { label: { mr: 'अर्ज व कागदपत्रे', en: 'Forms & Docs' }, to: '/services/forms' },
  { label: { mr: 'शासकीय योजना', en: 'Schemes' }, to: '/schemes' },
  { label: { mr: 'विकासकामे', en: 'Works' }, to: '/works' },
  { label: { mr: 'संपर्क', en: 'Contact' }, to: '/contact' },
];
