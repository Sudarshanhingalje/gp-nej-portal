/**
 * Centralized Media & Documents Manifest
 * सर्व बदलणारे फोटो, QR कोड्स आणि PDF डॉक्युमेंट्सचे पाथ व alt मजकूर एकाच ठिकाणी व्यवस्थापित केले आहेत.
 */
export const MEDIA_MANIFEST = {
  qr: {
    property: {
      src: '/images/qr/house-tax-qr-demo.png',
      alt: { mr: 'घरपट्टी कर भरणा QR कोड (नमुना)', en: 'House Tax Payment QR Code (Demo)' },
    },
    water: {
      src: '/images/qr/water-tax-qr-demo.png',
      alt: { mr: 'पाणीपट्टी कर भरणा QR कोड (नमुना)', en: 'Water Tax Payment QR Code (Demo)' },
    },
  },
  officials: {
    sarpanch: '/images/officials/sarpanch.jpg',
    upasarpanch: '/images/officials/upasarpanch.jpg',
    gramsevak: '/images/officials/gramsevak.jpg',
  },
  facilities: {
    schools: [
      { id: 'school-1', src: '/images/facilities/schools/school-1-demo.jpg', alt: { mr: 'प्राथमिक शाळा नेज क्रमांक १', en: 'Primary School Nej No. 1' } },
      { id: 'school-2', src: '/images/facilities/schools/school-2-demo.jpg', alt: { mr: 'प्राथमिक शाळा नेज क्रमांक २', en: 'Primary School Nej No. 2' } },
      { id: 'school-3', src: '/images/facilities/schools/school-3-demo.jpg', alt: { mr: 'माध्यमिक विद्यालय नेज', en: 'Secondary School Nej' } },
    ],
    health: [
      { id: 'health-1', src: '/images/facilities/health/health-center-demo.jpg', alt: { mr: 'प्राथमिक आरोग्य केंद्र नेज', en: 'Primary Health Centre Nej' } },
      { id: 'health-2', src: '/images/facilities/health/sub-center-demo.jpg', alt: { mr: 'आरोग्य उपकेंद्र नेज', en: 'Health Sub-Centre Nej' } },
    ],
    water: [
      { id: 'water-1', src: '/images/facilities/water/water-tank-demo.jpg', alt: { mr: 'पाण्याची टाकी नेज', en: 'Overhead Water Tank Nej' } },
      { id: 'water-2', src: '/images/facilities/water/water-supply-demo.jpg', alt: { mr: 'नळ पाणीपुरवठा योजना नेज', en: 'Piped Water Supply Nej' } },
    ],
    sanitation: [
      { id: 'sanitation-1', src: '/images/facilities/sanitation/sanitation-waste-demo.jpg', alt: { mr: 'स्वच्छता व कचरा संकलन', en: 'Waste Collection & Sanitation' } },
      { id: 'sanitation-2', src: '/images/facilities/sanitation/sanitation-drainage-demo.jpg', alt: { mr: 'सांडपाणी व गटार स्वच्छता', en: 'Drainage Sanitation' } },
      { id: 'sanitation-3', src: '/images/facilities/sanitation/sanitation-toilets-demo.jpg', alt: { mr: 'सार्वजनिक स्वच्छतागृह', en: 'Public Sanitation Facility' } },
    ],
    temples: [
      { id: 'temple-1', src: '/images/temples/ganesh-mandir.svg', alt: { mr: 'शिवरत्न गणेश मंदिर, नेज', en: 'Shivaratan Ganesh Mandir, Nej' } },
      { id: 'hanuman-shivpuri', src: '/images/temples/hanuman-mandir-shivpuri-demo.jpg', alt: { mr: 'हनुमान मंदिर, शिवपुरी', en: 'Hanuman Mandir, Shivpuri' } },
      { id: 'hanuman-nej', src: '/images/temples/hanuman-mandir-nej-demo.jpg', alt: { mr: 'हनुमान मंदिर, नेज', en: 'Hanuman Mandir, Nej' } },
      { id: 'mahadev-sangavi', src: '/images/temples/mahadev-mandir-sangavi-demo.jpg', alt: { mr: 'महादेव मंदिर, सांगवी गल्ली, नेज', en: 'Mahadev Mandir, Sangavi Galli, Nej' } },
      { id: 'biroba-nej', src: '/images/temples/biroba-mandir-nej-demo.jpg', alt: { mr: 'श्री बिरोबा मंदिर, नेज', en: 'Shri Biroba Mandir, Nej' } },
      { id: 'dargah-nej', src: '/images/temples/dargah-nej-demo.jpg', alt: { mr: 'दर्गा, नेज', en: 'Dargah, Nej' } },
      { id: 'nej-church', src: '/images/temples/nej-church-demo.jpg', alt: { mr: 'नेज चर्च', en: 'Nej Church' } },
      { id: 'jagannath-nej', src: '/images/temples/jagannath-mandir-nej-demo.jpg', alt: { mr: 'श्री जगन्नाथ मंदिर, नेज–शिवपुरी', en: 'Shri Jagannath Mandir, Nej–Shivpuri' } },
    ],
    publicPlaces: [
      { id: 'gp-office', src: '/images/facilities/public/gp-office-demo.jpg', alt: { mr: 'ग्रामपंचायत कार्यालय, नेज', en: 'Gram Panchayat Office, Nej' } },
      { id: 'hall-1', src: '/images/facilities/public/sabha-gruha-1-demo.jpg', alt: { mr: 'सभागृह / समाज मंदिर १', en: 'Community Hall 1' } },
      { id: 'hall-2', src: '/images/facilities/public/sabha-gruha-2-demo.jpg', alt: { mr: 'सभागृह / समाज मंदिर २', en: 'Community Hall 2' } },
      { id: 'hall-3', src: '/images/facilities/public/sabha-gruha-3-demo.jpg', alt: { mr: 'सभागृह / समाज मंदिर ३', en: 'Community Hall 3' } },
      { id: 'library', src: '/images/facilities/public/public-library-demo.jpg', alt: { mr: 'सार्वजनिक वाचनालय, नेज', en: 'Public Library, Nej' } },
      { id: 'ground', src: '/images/facilities/public/playground-demo.jpg', alt: { mr: 'क्रीडांगण, नेज', en: 'Playground, Nej' } },
      { id: 'bus-1', src: '/images/facilities/public/bus-stop-1-demo.jpg', alt: { mr: 'बस थांबा १, नेज', en: 'Bus Stop 1, Nej' } },
      { id: 'bus-2', src: '/images/facilities/public/bus-stop-2-demo.jpg', alt: { mr: 'बस थांबा २, शिवपुरी', en: 'Bus Stop 2, Shivpuri' } },
      { id: 'disaster', src: '/images/facilities/public/disaster-shelter-demo.jpg', alt: { mr: 'आपत्ती व्यवस्थापन केंद्र', en: 'Disaster Management Support' } },
    ],
  },
  agriculture: [
    { id: 'agri-1', src: '/images/agriculture/krushi-seva-kendra-1-demo.jpg', alt: { mr: 'कृषी सेवा केंद्र १, नेज', en: 'Agriculture Service Centre 1, Nej' } },
    { id: 'agri-2', src: '/images/agriculture/krushi-seva-kendra-2-demo.jpg', alt: { mr: 'कृषी सेवा केंद्र २, नेज', en: 'Agriculture Service Centre 2, Nej' } },
  ],
  works: [
    '/images/works/work-1-demo.jpg',
    '/images/works/work-2-demo.jpg',
    '/images/works/work-3-demo.jpg',
  ],
  newsMedia: {
    articleImages: ['/images/slide-village-gate.jpg', '/images/slide-agriculture.jpg', '/images/slide-school.jpg'],
    videoThumbnail: '/images/hero-harit-gp.jpg',
    videoId: 'hV8k1VezhY4',
    videoUrl: 'https://youtu.be/hV8k1VezhY4',
  },
  pride: {
    soldiers: [
      '/images/pride/soldier-1-demo.svg',
      '/images/pride/soldier-2-demo.svg',
      '/images/pride/soldier-3-demo.svg',
      '/images/pride/soldier-4-demo.svg',
      '/images/pride/soldier-5-demo.svg',
      '/images/pride/soldier-6-demo.svg',
      '/images/pride/soldier-7-demo.svg',
    ],
    students: [
      '/images/pride/student-1-demo.svg',
      '/images/pride/student-2-demo.svg',
      '/images/pride/student-3-demo.svg',
      '/images/pride/student-4-demo.svg',
    ],
    personalities: [
      '/images/pride/personality-1-demo.svg',
      '/images/pride/personality-2-demo.svg',
      '/images/pride/personality-3-demo.svg',
      '/images/pride/personality-4-demo.svg',
      '/images/pride/personality-5-demo.svg',
      '/images/pride/personality-6-demo.svg',
    ],
    gauravDalan: {
      soldier: '/images/pride/wall-soldier-demo.svg',
      narishakti: '/images/pride/wall-narishakti-demo.svg',
      student: '/images/pride/wall-student-demo.svg',
      farmer: '/images/pride/wall-farmer-demo.svg',
      sports: '/images/pride/wall-sports-demo.svg',
      teacher: '/images/pride/wall-teacher-demo.svg',
    },
  },
  udyam: {
    brandLogo: '/images/udyam/nej-udyam-logo.png',
    heroSlides: {
      spices: '/images/udyam/slider/spices.jpg',
      bag: '/images/udyam/slider/bag.jpg',
      papad: '/images/udyam/slider/papad.jpg',
      tailoring: '/images/udyam/slider/tailoring.jpg',
      events: '/images/udyam/slider/events.jpg',
    },
    businesses: {
      d1: [
        '/images/udyam/businesses/business-1/product-1.jpg',
        '/images/udyam/businesses/business-1/product-2.jpg',
      ],
      d2: ['/images/udyam/businesses/business-2/product-1.jpg'],
      d3: ['/images/udyam/businesses/business-3/product-1.jpg'],
      d4: ['/images/udyam/businesses/business-4/product-1.jpg'],
      d5: ['/images/udyam/businesses/business-5/product-1.jpg'],
      d6: ['/images/udyam/businesses/business-6/product-1.jpg'],
    },
  },
  abhiyan: {
    videoFallbackThumb: '/images/gp-office-nej.png',
  },
  rti: {
    illustration: '/images/sections/civic-responsibility.png',
  },
  footer: {
    background: '/images/sections/footer-village-bg.jpg',
  },
  chatbot: {
    avatar: {
      src: '/images/chatbot/nejmitra-avatar.png',
      alt: {
        mr: 'नेजमित्र — ग्रामपंचायत सेवा सहाय्यक',
        en: 'NejMitra — Gram Panchayat Service Assistant',
      },
    },
  },
  documents: {
    formsDir: '/documents/forms',
    certificatesDir: '/documents/certificates',
    schemesDir: '/documents/schemes',
    libraryDir: '/documents/library',
    noticesDir: '/documents/notices',
    noticesBackupDir: '/documents/notices/backup',
    financeDir: '/documents/finance',
  },
};
