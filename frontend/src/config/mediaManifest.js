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
