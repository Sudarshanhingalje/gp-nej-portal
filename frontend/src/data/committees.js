export const COMMITTEES_DATA = [
  {
    id: 'water',
    name: { mr: 'पाणीपुरवठा समिती', en: 'Water Supply Committee', hi: 'जल आपूर्ति समिति' },
    responsibility: {
      mr: 'गावातील नळपाणी, टाकी स्वच्छता, पाणी गुणवत्ता व वेळापत्रक देखरेख.',
      en: 'Oversight of tap water, tank cleaning, quality, and schedule.',
      hi: 'गाँव में नल जल, टंकी स्वच्छता, गुणवत्ता व समय-सारणी की निगरानी।',
    },
    schedule: { mr: 'मासिक बैठक (पडताळणी आवश्यक)', en: 'Monthly meeting (Verification required)', hi: 'मासिक बैठक (सत्यापन आवश्यक)' },
  },
  {
    id: 'sanitation',
    name: { mr: 'स्वच्छता समिती', en: 'Sanitation Committee', hi: 'स्वच्छता समिति' },
    responsibility: {
      mr: 'कचरा संकलन, गटार स्वच्छता व स्वच्छ भारत उपक्रम समन्वय.',
      en: 'Waste collection, drainage cleaning, and Swachh Bharat coordination.',
      hi: 'कचरा संग्रहण, नाली सफाई एवं स्वच्छ भारत पहल समन्वय।',
    },
    schedule: { mr: 'मासिक आढावा (पडताळणी आवश्यक)', en: 'Monthly review (Verification required)', hi: 'मासिक समीक्षा (सत्यापन आवश्यक)' },
  },
  {
    id: 'health',
    name: { mr: 'आरोग्य समिती', en: 'Health Committee', hi: 'स्वास्थ्य समिति' },
    responsibility: {
      mr: 'आरोग्य उपकेंद्र समन्वय, लसीकरण व आरोग्य शिबिरे.',
      en: 'Health sub-centre coordination, immunization, and health camps.',
      hi: 'स्वास्थ्य उपकेंद्र समन्वय, टीकाकरण एवं स्वास्थ्य शिविर।',
    },
    schedule: { mr: 'त्रैमासिक आढावा (पडताळणी आवश्यक)', en: 'Quarterly review (Verification required)', hi: 'त्रैमासिक समीक्षा (सत्यापन आवश्यक)' },
  },
  {
    id: 'education',
    name: { mr: 'शिक्षण समिती', en: 'Education Committee', hi: 'शिक्षा समिति' },
    responsibility: {
      mr: 'जिल्हा परिषद शाळा व अंगणवाडी सुविधा विकास.',
      en: 'Development of ZP schools and Anganwadi facilities.',
      hi: 'जिला परिषद विद्यालयों एवं आंगनवाड़ी सुविधाओं का विकास।',
    },
    schedule: { mr: 'शालेय सत्रानुसार (पडताळणी आवश्यक)', en: 'Academic term basis (Verification required)', hi: 'शैक्षणिक सत्र अनुसार (सत्यापन आवश्यक)' },
  },
  {
    id: 'women-child',
    name: { mr: 'महिला व बालकल्याण समिती', en: 'Women & Child Welfare Committee', hi: 'महिला एवं बाल कल्याण समिति' },
    responsibility: {
      mr: 'महिला बचत गट, बालपोषण व महिला कल्याण निधी अंमलबजावणी.',
      en: 'SHG support, child nutrition, and women welfare fund execution.',
      hi: 'महिला स्वयं सहायता समूह, बाल पोषण व कल्याण निधि कार्यान्वयन।',
    },
    schedule: { mr: 'मासिक बैठक (पडताळणी आवश्यक)', en: 'Monthly meeting (Verification required)', hi: 'मासिक बैठक (सत्यापन आवश्यक)' },
  },
  {
    id: 'development',
    name: { mr: 'ग्रामविकास समिती', en: 'Village Development Committee', hi: 'ग्राम विकास समिति' },
    responsibility: {
      mr: 'विकासकामांचे नियोजन, ग्रामसभा विषय व निधी वापर देखरेख.',
      en: 'Development planning, Gram Sabha agenda, and fund monitoring.',
      hi: 'विकास कार्यों की योजना, ग्राम सभा विषय व निधि उपयोग निगरानी।',
    },
    schedule: { mr: 'नियमित बैठक (पडताळणी आवश्यक)', en: 'Regular meeting (Verification required)', hi: 'नियमित बैठक (सत्यापन आवश्यक)' },
  },
];

export const OFFICE_INFO = {
  hours: {
    mr: 'सोमवार ते शनिवार: सकाळी १०:०० ते सायंकाळी ५:४५ (दुसरा व चौथा शनिवार / शासकीय सुट्ट्या वगळता)',
    en: 'Monday to Saturday: 10:00 AM to 5:45 PM (Excluding 2nd/4th Saturdays & Public Holidays)',
    hi: 'सोमवार से शनिवार: प्रातः १०:०० से सायं ५:४५ बजे तक (द्वितीय/चतुर्थ शनिवार व सार्वजनिक अवकाश छोड़कर)',
  },
  emailPlaceholder: '[gpnej.official@domain — ईमेल टाका]',
  phonePlaceholder: '[क्रमांक टाका]',
};
