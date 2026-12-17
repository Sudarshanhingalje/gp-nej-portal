export const OFFICIALS_DATA = [
  {
    id: 'sarpanch',
    role: { mr: 'सरपंच', en: 'Sarpanch', hi: 'सरपंच' },
    name: {
      mr: 'मा. सौ. दिपाली सदाशिव गोंधळी',
      en: 'Smt. Dipali Sadashiv Gondhali',
      hi: 'श्रीमती दीपाली सदाशिव गोंधळी',
    },
    available: true,
    needsVerification: false,
    phonePlaceholder: false,
    wardInfo: null,
  },
  {
    id: 'upasarpanch',
    role: { mr: 'उपसरपंच', en: 'Deputy Sarpanch', hi: 'उपसरपंच' },
    name: {
      mr: 'मा. श्री. मनोज धोंडीराम कांबळे',
      en: 'Shri. Manoj Dhondiram Kamble',
      hi: 'श्री मनोज धोंडीराम कांबळे',
    },
    available: true,
    needsVerification: false,
    phonePlaceholder: false,
    wardInfo: null,
  },
  {
    id: 'gramsevak',
    role: {
      mr: 'ग्रामविकास अधिकारी (ग्रामसेवक / सचिव)',
      en: 'Village Development Officer (Gramsevak / Secretary)',
      hi: 'ग्राम विकास अधिकारी (ग्रामसेवक / सचिव)',
    },
    name: {
      mr: 'मा. श्रीम. एस. एस. शेळके',
      en: 'Smt. S. S. Shelke',
      hi: 'श्रीमती एस. एस. शेळके',
    },
    available: true,
    needsVerification: false,
    phonePlaceholder: false,
    wardInfo: null,
  },
];

export const STAFF_DATA = [
  {
    id: 'clerk-1',
    group: 'office',
    photo: '/images/staff/clerk-1.jpg',
    role: { mr: 'क्लार्क (लिपिक)', en: 'Clerk', hi: 'लिपिक (क्लर्क)' },
    name: { mr: 'श्री. अमिर ईलाई शिकलगार', en: 'Shri. Amir Ilai Shikalgar', hi: 'श्री अमीर ईलाई शिकलगार' },
    available: true,
  },
  {
    id: 'clerk-2',
    group: 'office',
    photo: '/images/staff/clerk-2.jpg',
    role: { mr: 'क्लार्क (लिपिक)', en: 'Clerk', hi: 'लिपिक (क्लर्क)' },
    name: { mr: 'सौ. अश्विनी गोपाळ सुतार', en: 'Smt. Ashwini Gopal Sutar', hi: 'श्रीमती अश्विनी गोपाल सुतार' },
    available: true,
  },
  {
    id: 'peon',
    group: 'office',
    photo: '/images/staff/peon.jpg',
    role: { mr: 'शिपाई', en: 'Peon / Office Attendant', hi: 'चपरासी (शिपाई)' },
    name: { mr: 'श्री. बाळासाहेब दशरथ कांबळे', en: 'Shri. Balasaheb Dashrath Kamble', hi: 'श्री बालासाहेब दशरथ कांबळे' },
    available: true,
  },
  {
    id: 'water-1',
    group: 'water',
    photo: '/images/staff/water-1.jpg',
    role: { mr: 'पाणीपुरवठा कर्मचारी (न. पा. पु. कर्मचारी)', en: 'Water Supply Staff', hi: 'जल आपूर्ति कर्मचारी' },
    name: { mr: 'श्री. जगन्नाथ ज्ञानू कुंभार', en: 'Shri. Jagannath Dnyanu Kumbhar', hi: 'श्री जगन्नाथ ज्ञानू कुंभार' },
    available: true,
  },
  {
    id: 'water-2',
    group: 'water',
    photo: '/images/staff/water-2.jpg',
    role: { mr: 'पाणीपुरवठा कर्मचारी (पाणी सोडणारे)', en: 'Water Supply Operator', hi: 'जल आपूर्ति ऑपरेटर' },
    name: { mr: 'श्री. मानसिंग सप्तसागरे', en: 'Shri. Mansing Saptasagare', hi: 'श्री मानसिंग सप्तसागरे' },
    available: true,
  },
];

export const WARDS_DATA = Array.from({ length: 6 }, (_, index) => ({
  wardNumber: index + 1,
  memberName: { mr: `प्रभाग क्र. ${index + 1}`, en: `Ward No. ${index + 1}`, hi: `वार्ड क्र. ${index + 1}` },
  available: true,
}));
