export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'village',
    year: '2026',
    isSample: true,
    src: '/images/slide-village-gate.jpg',
    title: { mr: 'नेज ग्रामीण परिसर व रस्ता (नमुना)', en: 'Nej Rural Area & Road (Sample)', hi: 'नेज ग्रामीण परिसर व सड़क (नमूना)' },
    date: '2026-11-12',
    location: { mr: 'नेज गाव परिसर (नमुना)', en: 'Nej Village (Sample)', hi: 'नेज गाँव परिसर (नमूना)' },
  },
  {
    id: 'gal-2',
    category: 'agriculture',
    year: '2026',
    isSample: true,
    src: '/images/slide-agriculture.jpg',
    title: { mr: 'शेती व सिंचन क्षेत्र (नमुना)', en: 'Agriculture & Irrigation Area (Sample)', hi: 'कृषि एवं सिंचाई क्षेत्र (नमूना)' },
    date: '2026-11-05',
    location: { mr: 'शेत शिवार (नमुना)', en: 'Farm Belt (Sample)', hi: 'कृषि क्षेत्र (नमूना)' },
  },
  {
    id: 'gal-3',
    category: 'education',
    year: '2026',
    isSample: true,
    src: '/images/slide-school.jpg',
    title: { mr: 'ग्रामीण प्राथमिक शाळा आवार (नमुना)', en: 'Rural Primary School Courtyard (Sample)', hi: 'ग्रामीण प्राथमिक विद्यालय प्रांगण (नमूना)' },
    date: '2026-10-20',
    location: { mr: 'शाळा परिसर (नमुना)', en: 'School Campus (Sample)', hi: 'विद्यालय परिसर (नमूना)' },
  },
];

export const PRIDE_SECTIONS = [
  {
    id: 'soldiers',
    title: { mr: 'सैनिक व माजी सैनिक', en: 'Serving Soldiers & Ex-Servicemen', hi: 'सैनिक एवं पूर्व सैनिक' },
    note: { mr: 'संबंधित सैनिक/कुटुंबांच्या संमतीने व अधिकृत पडताळणीअंती नावे अद्ययावत केली जातील.', en: 'Names will be updated with family consent and official verification.', hi: 'परिवार की सहमति व सत्यापन के साथ नाम अपडेट किए जाएंगे।' },
    cards: Array.from({ length: 7 }, (_, i) => ({
      id: `soldier-${i + 1}`,
      title: { mr: `सैनिक / माजी सैनिक ${i + 1}`, en: `Soldier / Ex-Serviceman ${i + 1}`, hi: `सैनिक / पूर्व सैनिक ${i + 1}` },
      subtitle: { mr: 'भारतीय सैन्य दल (नोंद संकलित)', en: 'Indian Armed Forces (Compiling)', hi: 'भारतीय सशस्त्र बल (संकलन)' },
    })),
  },
  {
    id: 'students',
    title: { mr: 'गुणवंत विद्यार्थी', en: 'Meritorious Students', hi: 'मेधावी छात्र' },
    note: { mr: 'पालक व शाळेच्या संमतीने गुणवंत विद्यार्थ्यांची नावे अद्ययावत केली जातील.', en: 'Meritorious student records will be updated with parent/school consent.', hi: 'अभिभावक व विद्यालय की सहमति से विवरण अपडेट किया जाएगा।' },
    cards: Array.from({ length: 4 }, (_, i) => ({
      id: `student-${i + 1}`,
      title: { mr: `गुणवंत विद्यार्थी ${i + 1}`, en: `Meritorious Student ${i + 1}`, hi: `मेधावी छात्र ${i + 1}` },
      subtitle: { mr: 'शिष्यवृत्ती / बोर्ड गुणवत्ता', en: 'Scholarship / Board Merit', hi: 'छात्रवृत्ति / बोर्ड मेरिट' },
    })),
  },
  {
    id: 'personalities',
    title: { mr: 'गौरवशाली व्यक्तिमत्त्वे व पुरस्कार', en: 'Eminent Personalities & Awards', hi: 'गौरवशाली व्यक्तित्व एवं पुरस्कार' },
    note: { mr: 'सामाजिक कार्यकर्ते, शिक्षक, शेतकरी, खेळाडू व पुरस्कारांची नोंद अद्ययावत केली जाईल.', en: 'Records of social workers, educators, farmers, athletes, and awards will be updated.', hi: 'सामाजिक कार्यकर्ताओं, शिक्षकों, किसानों, खिलाड़ियों व पुरस्कारों का विवरण अपडेट किया जाएगा।' },
    cards: Array.from({ length: 6 }, (_, i) => ({
      id: `personality-${i + 1}`,
      title: { mr: `गौरवशाली व्यक्तिमत्त्व ${i + 1}`, en: `Eminent Personality ${i + 1}`, hi: `गौरवशाली व्यक्तित्व ${i + 1}` },
      subtitle: { mr: 'सामाजिक / शैक्षणिक / कृषी योगदान', en: 'Social / Education / Agri Contribution', hi: 'सामाजिक / शैक्षणिक / कृषि योगदान' },
    })),
  },
];
