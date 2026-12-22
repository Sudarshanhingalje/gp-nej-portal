import { PRIDE_MEDIA } from './media';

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

export const PRIDE_DISCLAIMER = {
  mr: 'नमुना माहिती: खालील सर्व नावे, पदे व छायाचित्रे नमुना (Demo) स्वरूपात आहेत; अधिकृत पडताळणीअंती अद्ययावत केली जातील.',
  en: 'Sample Info: All names, details, and photographs below are placeholders and will be updated after official verification.',
};

export const PRIDE_SECTIONS = [
  {
    id: 'soldiers',
    style: 'spotlight',
    accent: 'army',
    title: { mr: '१. सैनिक व माजी सैनिक', en: '1. Serving Soldiers & Ex-Servicemen' },
    note: { mr: 'संबंधित सैनिक व कुटुंबांच्या संमतीने अधिकृत नावे अद्ययावत केली जातील.', en: 'Official names will be updated with family consent.' },
    featuredQuote: {
      mr: '“देशसेवा हीच सर्वोच्च सेवा.” — मौजे नेज गावातील वीर जवान व माजी सैनिकांचा आम्हाला सार्थ अभिमान आहे.',
      en: '“Service to the nation is the highest duty.” — Nej is proud of its serving soldiers and veterans.',
    },
    cards: [
      {
        id: 'soldier-1',
        img: PRIDE_MEDIA.soldiers[0],
        title: { mr: 'सुभेदार रमेश पाटील (नमुना)', en: 'Subedar Ramesh Patil (Sample)' },
        subtitle: { mr: '२२ वर्षे यशस्वी भारतीय सैन्य सेवा', en: '22 Years Distinguished Army Service' },
      },
      {
        id: 'soldier-2',
        img: PRIDE_MEDIA.soldiers[1],
        title: { mr: 'हवालदार संदीप चौगुले (नमुना)', en: 'Havildar Sandeep Chougule (Sample)' },
        subtitle: { mr: 'मराठा लाईट इन्फंट्री — कार्यरत जवान', en: 'Maratha Light Infantry — Serving' },
      },
      {
        id: 'soldier-3',
        img: PRIDE_MEDIA.soldiers[2],
        title: { mr: 'नाईक अमोल जाधव (नमुना)', en: 'Naik Amol Jadhav (Sample)' },
        subtitle: { mr: 'सीमा सुरक्षा दल (BSF) सेवा', en: 'Border Security Force (BSF)' },
      },
      {
        id: 'soldier-4',
        img: PRIDE_MEDIA.soldiers[3],
        title: { mr: 'जवान आकाश शिंदे (नमुना)', en: 'Sepoy Akash Shinde (Sample)' },
        subtitle: { mr: 'भारतीय नौदल — तांत्रिक विभाग', en: 'Indian Navy — Technical Wing' },
      },
      {
        id: 'soldier-5',
        img: PRIDE_MEDIA.soldiers[4],
        title: { mr: 'माजी सैनिक प्रकाश माने (नमुना)', en: 'Ex-Serviceman Prakash Mane (Sample)' },
        subtitle: { mr: 'माजी सैनिक संघटना समन्वयक', en: 'Ex-Servicemen Welfare Coordinator' },
      },
      {
        id: 'soldier-6',
        img: PRIDE_MEDIA.soldiers[5],
        title: { mr: 'जवान रोहित कुंभार (नमुना)', en: 'Sepoy Rohit Kumbhar (Sample)' },
        subtitle: { mr: 'केंद्रीय राखीव पोलीस दल (CRPF)', en: 'Central Reserve Police Force (CRPF)' },
      },
      {
        id: 'soldier-7',
        img: PRIDE_MEDIA.soldiers[6],
        title: { mr: 'कॅप्टन विशाल कदम (नमुना)', en: 'Capt. Vishal Kadam (Sample)' },
        subtitle: { mr: 'भारतीय वायुसेना — तांत्रिक अधिकारी', en: 'Indian Air Force — Technical Officer' },
      },
    ],
  },
  {
    id: 'students',
    style: 'scholar',
    title: { mr: '२. गुणवंत विद्यार्थी', en: '2. Meritorious Students' },
    note: { mr: 'पालक व शाळेच्या संमतीने गुणवंत विद्यार्थ्यांची नावे अद्ययावत केली जातील.', en: 'Meritorious student records will be updated with parent/school consent.' },
    cards: [
      {
        id: 'student-1',
        img: PRIDE_MEDIA.students[0],
        title: { mr: 'कु. स्नेहा माने (नमुना)', en: 'Ms. Sneha Mane (Sample)' },
        subtitle: { mr: '१० वी बोर्ड परीक्षा — ९३% गुणवत्ता', en: '10th SSC Board — 93% Merit' },
      },
      {
        id: 'student-2',
        img: PRIDE_MEDIA.students[1],
        title: { mr: 'चि. प्रणव पाटील (नमुना)', en: 'Master Pranav Patil (Sample)' },
        subtitle: { mr: '१२ वी विज्ञान — ९१% व MHT-CET यश', en: '12th Science — 91% & MHT-CET' },
      },
      {
        id: 'student-3',
        img: PRIDE_MEDIA.students[2],
        title: { mr: 'कु. ऋतुजा चौगुले (नमुना)', en: 'Ms. Rutuja Chougule (Sample)' },
        subtitle: { mr: 'राज्यस्तरीय शिष्यवृत्ती परीक्षा गुणवत्ता', en: 'State Scholarship Merit Holder' },
      },
      {
        id: 'student-4',
        img: PRIDE_MEDIA.students[3],
        title: { mr: 'चि. ओमकार सुतार (नमुना)', en: 'Master Omkar Sutar (Sample)' },
        subtitle: { mr: 'जिल्हास्तरीय विज्ञान प्रदर्शन प्रथम क्रमांक', en: 'District Science Exhibition 1st Rank' },
      },
    ],
  },
  {
    id: 'personalities',
    style: 'spotlight',
    accent: 'plum',
    title: { mr: '३. नारीशक्ती, गौरवशाली व्यक्तिमत्त्वे व पुरस्कार', en: '3. Nari Shakti, Eminent Personalities & Awards' },
    note: { mr: 'गावातील कर्तृत्ववान महिला, सामाजिक कार्यकर्ते, शिक्षक, शेतकरी व खेळाडू.', en: 'Achieving women, social workers, educators, farmers, and athletes of the village.' },
    featuredQuote: {
      mr: 'बचत गटातून ४० महिलांना रोजगार. “एकत्र आलो तर गाव पुढे जातो.”',
      en: 'Employment for 40 women through SHGs. “Together we take our village forward.”',
    },
    cards: [
      {
        id: 'personality-1',
        img: PRIDE_MEDIA.personalities[0],
        title: { mr: 'सौ. सुनीता जाधव (नमुना)', en: 'Smt. Sunita Jadhav (Sample)' },
        subtitle: { mr: 'महिला बचत गट सक्षमीकरण पुरस्कार', en: 'Women SHG Empowerment Award' },
      },
      {
        id: 'personality-2',
        img: PRIDE_MEDIA.personalities[1],
        title: { mr: 'कु. प्रिया शिंदे (नमुना)', en: 'Ms. Priya Shinde (Sample)' },
        subtitle: { mr: 'राज्यस्तरीय कबड्डी सुवर्णपदक', en: 'State Level Kabaddi Gold Medal' },
      },
      {
        id: 'personality-3',
        img: PRIDE_MEDIA.personalities[2],
        title: { mr: 'श्रीमती कमल देसाई (नमुना)', en: 'Smt. Kamal Desai (Sample)' },
        subtitle: { mr: 'जिल्हा आदर्श शिक्षिका पुरस्कार', en: 'District Ideal Teacher Award' },
      },
      {
        id: 'personality-4',
        img: PRIDE_MEDIA.personalities[3],
        title: { mr: 'श्री. विठ्ठल कदम (नमुना)', en: 'Shri. Vitthal Kadam (Sample)' },
        subtitle: { mr: 'आदर्श प्रगतशील शेतकरी पुरस्कार', en: 'Ideal Progressive Farmer Award' },
      },
      {
        id: 'personality-5',
        img: PRIDE_MEDIA.personalities[4],
        title: { mr: 'डॉ. अनिता कुलकर्णी (नमुना)', en: 'Dr. Anita Kulkarni (Sample)' },
        subtitle: { mr: 'ग्रामीण आरोग्य व वैद्यकीय सेवा गौरव', en: 'Rural Health & Medical Service' },
      },
      {
        id: 'personality-6',
        img: PRIDE_MEDIA.personalities[5],
        title: { mr: 'श्री. महादेव साठे (नमुना)', en: 'Shri. Mahadev Sathe (Sample)' },
        subtitle: { mr: 'जलसंधारण व वृक्षारोपण सामाजिक कार्य', en: 'Water Conservation & Plantation' },
      },
    ],
  },
  {
    id: 'gauravDalan',
    style: 'galleryWall',
    title: { mr: '४. गौरव दालन (सन्मान भिंत)', en: '4. Gaurav Dalan (Honour Wall)' },
    note: { mr: 'फ्रेम केलेल्या फोटोंची सन्मान भिंत — अधिकृत नावे व छायाचित्रांसह अद्ययावत होईल.', en: 'Framed Honour Wall — to be updated with verified names and photographs.' },
    cards: [
      {
        id: 'wall-1',
        img: PRIDE_MEDIA.gauravDalan.soldier,
        title: { mr: 'सुभेदार रमेश पाटील (नमुना)', en: 'Subedar Ramesh Patil (Sample)' },
        subtitle: { mr: '२२ वर्षे भारतीय सैन्य सेवा', en: '22 Years Indian Army Service' },
      },
      {
        id: 'wall-2',
        img: PRIDE_MEDIA.gauravDalan.narishakti,
        title: { mr: 'सौ. सुनीता जाधव (नमुना)', en: 'Smt. Sunita Jadhav (Sample)' },
        subtitle: { mr: 'बचत गटातून ४० महिलांना रोजगार', en: 'Women Empowerment via SHG' },
      },
      {
        id: 'wall-3',
        img: PRIDE_MEDIA.gauravDalan.student,
        title: { mr: 'कु. स्नेहा माने (नमुना)', en: 'Ms. Sneha Mane (Sample)' },
        subtitle: { mr: '१० वी बोर्ड ९३% गुणवत्ता', en: '10th SSC Board 93% Merit' },
      },
      {
        id: 'wall-4',
        img: PRIDE_MEDIA.gauravDalan.farmer,
        title: { mr: 'श्री. विठ्ठल कदम (नमुना)', en: 'Shri. Vitthal Kadam (Sample)' },
        subtitle: { mr: 'आदर्श प्रगतशील शेतकरी पुरस्कार', en: 'Ideal Progressive Farmer Award' },
      },
      {
        id: 'wall-5',
        img: PRIDE_MEDIA.gauravDalan.sports,
        title: { mr: 'कु. प्रिया शिंदे (नमुना)', en: 'Ms. Priya Shinde (Sample)' },
        subtitle: { mr: 'राज्यस्तरीय कबड्डी सुवर्णपदक', en: 'State Kabaddi Gold Medal' },
      },
      {
        id: 'wall-6',
        img: PRIDE_MEDIA.gauravDalan.teacher,
        title: { mr: 'श्रीमती कमल देसाई (नमुना)', en: 'Smt. Kamal Desai (Sample)' },
        subtitle: { mr: 'आदर्श शिक्षिका पुरस्कार', en: 'Ideal Teacher Award' },
      },
    ],
  },
];
