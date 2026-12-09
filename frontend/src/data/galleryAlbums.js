export const GALLERY_YEARS = [2026, 2025, 2024, 2023, 2022];

export const GALLERY_CATEGORIES = [
  { id: 'all', key: 'filterAll' },
  { id: 'village', key: 'filterVillage' },
  { id: 'agriculture', key: 'filterAgriculture' },
  { id: 'education', key: 'filterEducation' },
  { id: 'works', key: 'filterWorks' },
  { id: 'events', key: 'filterEvents' },
];

const TEMPLATES = [
  {
    key: 'village-road',
    category: 'village',
    monthDay: '02-12',
    title: { mr: 'नेज ग्रामीण परिसर व मुख्य रस्ता', en: 'Nej Village Area & Main Road', hi: 'नेज ग्रामीण परिसर व मुख्य सड़क' },
    place: { mr: 'नेज गावठाण परिसर', en: 'Nej Gaothan Area', hi: 'नेज गांवठाण परिसर' },
    info: {
      mr: 'गावातील मुख्य प्रवेशद्वार, अंतर्गत रस्ते व स्वच्छ परिसराची पाहणी व सुधारणा उपक्रम.',
      en: 'Inspection and upkeep of village entrance, internal roads, and clean surroundings.',
      hi: 'गाँव के मुख्य प्रवेश द्वार, आंतरिक सड़कों और स्वच्छ परिसर का निरीक्षण एवं सुधार।',
    },
    photos: [
      { src: '/images/slide-village-gate.jpg', cap: { mr: 'नेज गाव मुख्य परिसर', en: 'Nej Village Main Area', hi: 'नेज गाँव मुख्य परिसर' } },
      { src: '/images/slide-agriculture.jpg', cap: { mr: 'गाव शिवार व रस्ता', en: 'Village Outskirts & Road', hi: 'गाँव शिवार व सड़क' } },
      { src: '/images/slide-school.jpg', cap: { mr: 'सार्वजनिक परिसर स्वच्छता', en: 'Public Campus Cleanliness', hi: 'सार्वजनिक परिसर स्वच्छता' } },
    ],
  },
  {
    key: 'agri-water',
    category: 'agriculture',
    monthDay: '06-05',
    title: { mr: 'शेती, जलसंधारण व वृक्षारोपण मोहीम', en: 'Agriculture, Water Conservation & Plantation', hi: 'कृषि, जल संरक्षण व वृक्षारोपण अभियान' },
    place: { mr: 'नेज शेत शिवार व पाणंद', en: 'Nej Farm Belt & Watershed', hi: 'नेज कृषि क्षेत्र एवं जलग्रहण' },
    info: {
      mr: 'जलसंधारण, बंधारे दुरुस्ती व पर्यावरण दिनानिमित्त देशी वृक्षांची लागवड.',
      en: 'Watershed upkeep, check-dam maintenance, and native tree plantation drive.',
      hi: 'जल संरक्षण, बंधारा मरम्मत एवं पर्यावरण दिवस पर देशी वृक्षों का रोपण।',
    },
    photos: [
      { src: '/images/slide-agriculture.jpg', cap: { mr: 'सिंचन व शेत शिवार', en: 'Irrigation & Farm Belt', hi: 'सिंचाई एवं कृषि क्षेत्र' } },
      { src: '/images/slide-village-gate.jpg', cap: { mr: 'रस्त्याकडेला वृक्षारोपण', en: 'Roadside Tree Plantation', hi: 'सड़क किनारे वृक्षारोपण' } },
    ],
  },
  {
    key: 'edu-school',
    category: 'education',
    monthDay: '04-07',
    title: { mr: 'जिल्हा परिषद शाळा व विद्यार्थी उपक्रम', en: 'ZP School & Student Initiatives', hi: 'जिला परिषद विद्यालय व छात्र पहल' },
    place: { mr: 'जि. प. प्राथमिक शाळा, नेज', en: 'ZP Primary School, Nej', hi: 'जि. प. प्राथमिक विद्यालय, नेज' },
    info: {
      mr: 'शालेय डिजिटल उपक्रम, आरोग्य तपासणी आणि गुणवंत विद्यार्थ्यांचा सत्कार समारंभ.',
      en: 'School digital learning, student health checkup, and merit felicitation program.',
      hi: 'विद्यालय डिजिटल पहल, स्वास्थ्य जांच एवं मेधावी छात्र सम्मान समारोह।',
    },
    photos: [
      { src: '/images/slide-school.jpg', cap: { mr: 'शाळा आवार व उपक्रम', en: 'School Courtyard & Activity', hi: 'विद्यालय प्रांगण व गतिविधि' } },
      { src: '/images/slide-village-gate.jpg', cap: { mr: 'विद्यार्थी व ग्रामस्थ सहभाग', en: 'Student & Villager Participation', hi: 'छात्र व ग्रामवासी सहभागिता' } },
    ],
  },
  {
    key: 'dev-works',
    category: 'works',
    monthDay: '01-20',
    title: { mr: 'रस्ता काँक्रीटीकरण व गटार बांधकाम', en: 'Road Concreting & Drainage Work', hi: 'सड़क कंक्रीटीकरण व नाली निर्माण' },
    place: { mr: 'वॉर्ड क्र. १ ते ३, नेज', en: 'Wards 1 to 3, Nej', hi: 'वार्ड क्र. 1 से 3, नेज' },
    info: {
      mr: 'अंतर्गत रस्त्यांचे काँक्रीटीकरण, बंदिस्त गटार व एलईडी पथदिवे बसविण्याचे काम.',
      en: 'Internal concrete roads, covered drainage lines, and LED street-light installation.',
      hi: 'आंतरिक सड़कों का कंक्रीटीकरण, बंद नाली व एलईडी स्ट्रीट लाइट स्थापना कार्य।',
    },
    photos: [
      { src: '/images/slide-village-gate.jpg', cap: { mr: 'पूर्ण झालेला अंतर्गत रस्ता', en: 'Completed Internal Road', hi: 'पूर्ण आंतरिक सड़क' } },
      { src: '/images/slide-agriculture.jpg', cap: { mr: 'पाणी निचरा व्यवस्था', en: 'Drainage & Side Channel', hi: 'जल निकासी व्यवस्था' } },
    ],
  },
  {
    key: 'nat-clean',
    category: 'events',
    monthDay: '08-15',
    title: { mr: 'स्वातंत्र्य दिन ध्वजारोहण व ग्राम स्वच्छता', en: 'Independence Day & Village Cleanliness Drive', hi: 'स्वतंत्रता दिवस ध्वजारोहण व ग्राम स्वच्छता' },
    place: { mr: 'ग्रामपंचायत कार्यालय, नेज', en: 'Gram Panchayat Office, Nej', hi: 'ग्राम पंचायत कार्यालय, नेज' },
    info: {
      mr: 'ध्वजारोहण सोहळा, ग्रामसभा व ग्रामस्थांच्या श्रमदानातून स्वच्छता अभियान.',
      en: 'Flag hoisting ceremony, Gram Sabha, and community shramdaan cleanliness drive.',
      hi: 'ध्वजारोहण समारोह, ग्राम सभा एवं ग्रामवासियों के श्रमदान से स्वच्छता अभियान।',
    },
    photos: [
      { src: '/images/slide-school.jpg', cap: { mr: 'ध्वजारोहण व संचलन', en: 'Flag Hoisting & Parade', hi: 'ध्वजारोहण व परेड' } },
      { src: '/images/slide-village-gate.jpg', cap: { mr: 'ग्राम स्वच्छता श्रमदान', en: 'Village Cleanliness Shramdaan', hi: 'ग्राम स्वच्छता श्रमदान' } },
    ],
  },
];

export const GALLERY_ALBUMS = GALLERY_YEARS.flatMap((year) =>
  TEMPLATES.map((tpl) => ({
    id: `${tpl.key}-${year}`,
    year,
    category: tpl.category,
    date: `${year}-${tpl.monthDay}`,
    title: tpl.title,
    place: tpl.place,
    info: tpl.info,
    photos: tpl.photos,
  }))
);
