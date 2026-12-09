export const WORKS_DATA = [
  {
    id: 'work-1',
    isSample: true,
    statusKey: 'ongoing',
    year: '2026',
    wardNumber: '1',
    startDate: '2026-08-15',
    endDate: '2027-01-30',
    title: {
      mr: 'अंतर्गत काँक्रीट रस्ता व गटार सुधारणा (नमुना)',
      en: 'Internal Concrete Road and Drainage Improvement (Sample)',
      hi: 'आंतरिक कंक्रीट सड़क एवं नाली सुधार कार्य (नमूना)',
    },
    ward: { mr: 'प्रभाग क्र. १–२ (नमुना)', en: 'Ward No. 1–2 (Sample)', hi: 'वार्ड क्र. १–२ (नमूना)' },
    workType: { mr: 'रस्ते व गटार', en: 'Roads & Drainage', hi: 'सड़क एवं नाली' },
    schemeName: { mr: 'राज्य ग्रामीण विकास निधी (नमुना)', en: 'State Rural Dev Fund (Sample)', hi: 'राज्य ग्रामीण विकास निधि (नमूना)' },
    budget: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' },
    progress: 65,
    status: { mr: 'प्रगतीपथावर', en: 'In Progress', hi: 'प्रगति पर' },
  },
  {
    id: 'work-2',
    isSample: true,
    statusKey: 'ongoing',
    year: '2026',
    wardNumber: '3',
    startDate: '2026-09-10',
    endDate: '2026-12-30',
    title: {
      mr: 'सौर पथदिवे बसविणे व दुरुस्ती (नमुना)',
      en: 'Solar Streetlight Installation and Maintenance (Sample)',
      hi: 'सौर स्ट्रीटलाइट स्थापना एवं मरम्मत (नमूना)',
    },
    ward: { mr: 'मुख्य चौक परिसर (नमुना)', en: 'Main Chowk Area (Sample)', hi: 'मुख्य चौक क्षेत्र (नमूना)' },
    workType: { mr: 'ऊर्जा व पथदिवे', en: 'Energy & Streetlights', hi: 'ऊर्जा एवं स्ट्रीटलाइट' },
    schemeName: { mr: '१५ वा वित्त आयोग (नमुना)', en: '15th Finance Commission (Sample)', hi: '१५वां वित्त आयोग (नमूना)' },
    budget: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' },
    progress: 80,
    status: { mr: 'प्रगतीपथावर', en: 'In Progress', hi: 'प्रगति पर' },
  },
  {
    id: 'work-3',
    isSample: true,
    statusKey: 'completed',
    year: '2025',
    wardNumber: '4',
    startDate: '2025-11-01',
    endDate: '2026-03-15',
    title: {
      mr: 'जलस्रोत स्वच्छता व पाणी टाकी देखभाल (नमुना)',
      en: 'Water Source Cleaning and Overhead Tank Maintenance (Sample)',
      hi: 'जल स्रोत स्वच्छता एवं पानी टंकी रखरखाव (नमूना)',
    },
    ward: { mr: 'प्रभाग क्र. ४ (नमुना)', en: 'Ward No. 4 (Sample)', hi: 'वार्ड क्र. ४ (नमूना)' },
    workType: { mr: 'पाणीपुरवठा', en: 'Water Supply', hi: 'जल आपूर्ति' },
    schemeName: { mr: 'जल जीवन मिशन (नमुना)', en: 'Jal Jeevan Mission (Sample)', hi: 'जल जीवन मिशन (नमूना)' },
    budget: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' },
    progress: 100,
    status: { mr: 'पूर्ण', en: 'Completed', hi: 'पूर्ण' },
  },
];

export const SCHEMES_DATA = [
  {
    id: 'pmay',
    name: {
      mr: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
      en: 'Pradhan Mantri Awaas Yojana (Gramin)',
      hi: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
    },
    summary: {
      mr: 'पात्र ग्रामीण कुटुंबांसाठी पक्के घर बांधकामाकरिता शासकीय अनुदान.',
      en: 'Government assistance for constructing pucca houses for eligible rural households.',
      hi: 'पात्र ग्रामीण परिवारों को पक्के घर के निर्माण हेतु सरकारी सहायता।',
    },
  },
  {
    id: 'mgnrega',
    name: {
      mr: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)',
      en: 'Mahatma Gandhi NREGA (MGNREGA)',
      hi: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी योजना (मनरेगा)',
    },
    summary: {
      mr: 'ग्रामीण कुटुंबांना अकुशल रोजगाराची हमी व गावपातळीवर टिकाऊ कामांची निर्मिती.',
      en: 'Guaranteed wage employment for rural households and creation of durable community assets.',
      hi: 'ग्रामीण परिवारों को रोजगार की गारंटी और गाँव स्तर पर टिकाऊ परिसंपत्तियों का निर्माण।',
    },
  },
  {
    id: 'jjm',
    name: {
      mr: 'जल जीवन मिशन',
      en: 'Jal Jeevan Mission',
      hi: 'जल जीवन मिशन',
    },
    summary: {
      mr: 'प्रत्येक ग्रामीण कुटुंबाला कार्यात्मक नळजोडणीद्वारे स्वच्छ पिण्याचे पाणी पुरविण्याचे उद्दिष्ट.',
      en: 'Aims to provide safe drinking water through functional household tap connections.',
      hi: 'प्रत्येक ग्रामीण परिवार को नल कनेक्शन द्वारा स्वच्छ पेयजल उपलब्ध कराने का लक्ष्य।',
    },
  },
  {
    id: 'sbm',
    name: {
      mr: 'स्वच्छ भारत अभियान (ग्रामीण)',
      en: 'Swachh Bharat Mission (Gramin)',
      hi: 'स्वच्छ भारत मिशन (ग्रामीण)',
    },
    summary: {
      mr: 'गावातील घनकचरा व सांडपाणी व्यवस्थापन, वैयक्तिक व सार्वजनिक स्वच्छता.',
      en: 'Solid and liquid waste management, individual and community sanitation in the village.',
      hi: 'गाँव में ठोस व तरल अपशिष्ट प्रबंधन, व्यक्तिगत एवं सामुदायिक स्वच्छता।',
    },
  },
];

export const EVENTS_DATA = [
  {
    id: 'evt-1',
    date: '2026-12-15',
    isSample: true,
    title: {
      mr: 'आरोग्य तपासणी व लसीकरण मार्गदर्शन शिबिर (नमुना)',
      en: 'Health Check-up and Immunization Guidance Camp (Sample)',
      hi: 'स्वास्थ्य जांच एवं टीकाकरण मार्गदर्शन शिविर (नमूना)',
    },
    location: { mr: 'ग्रामपंचायत सभागृह (नमुना)', en: 'Gram Panchayat Hall (Sample)', hi: 'ग्राम पंचायत सभागार (नमूना)' },
  },
  {
    id: 'evt-2',
    date: '2026-12-22',
    isSample: true,
    title: {
      mr: 'डिजिटल साक्षरता व नागरिक सेवा मार्गदर्शन कार्यशाळा (नमुना)',
      en: 'Digital Literacy and Citizen Services Workshop (Sample)',
      hi: 'डिजिटल साक्षरता एवं नागरिक सेवा मार्गदर्शन कार्यशाला (नमूना)',
    },
    location: { mr: 'जिल्हा परिषद शाळा आवार (नमुना)', en: 'ZP School Courtyard (Sample)', hi: 'जिला परिषद विद्यालय प्रांगण (नमूना)' },
  },
];

export const EMERGENCY_CONTACTS = [
  {
    id: 'police',
    label: { mr: 'पोलीस मदत (आपातकालीन)', en: 'Police Emergency', hi: 'पुलिस सहायता (आपातकालीन)' },
    number: '112',
    display: { mr: '११२', en: '112', hi: '११२' },
    isTel: true,
  },
  {
    id: 'ambulance',
    label: { mr: 'रुग्णवाहिका सेवा', en: 'Ambulance Service', hi: 'एम्बुलेंस सेवा' },
    number: '108',
    display: { mr: '१०८', en: '108', hi: '१०८' },
    isTel: true,
  },
  {
    id: 'fire',
    label: { mr: 'अग्निशमन दल', en: 'Fire Brigade', hi: 'अग्निशमन सेवा' },
    number: '101',
    display: { mr: '१०१', en: '101', hi: '१०१' },
    isTel: true,
  },
  {
    id: 'msedcl',
    label: { mr: 'महावितरण वीज तक्रार', en: 'MSEDCL Electricity Helpline', hi: 'महावितरण बिजली शिकायत' },
    number: '1912',
    display: { mr: '१९१२', en: '1912', hi: '१९१२' },
    isTel: true,
  },
  {
    id: 'gp-office',
    label: { mr: 'ग्रामपंचायत कार्यालय संपर्क', en: 'Gram Panchayat Office Contact', hi: 'ग्राम पंचायत कार्यालय संपर्क' },
    number: null,
    display: { mr: '[क्रमांक टाका]', en: '[Insert number]', hi: '[नंबर दर्ज करें]' },
    isTel: false,
  },
];
