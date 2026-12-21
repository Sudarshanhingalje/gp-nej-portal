export const OFFICIALS_DATA = [
  {
    id: 'sarpanch',
    photo: '/images/officials/sarpanch.jpg',
    role: { mr: 'सरपंच', en: 'Sarpanch' },
    name: {
      mr: 'मा. सौ. दिपाली सदाशिव गोंधळी',
      en: 'Smt. Dipali Sadashiv Gondhali',
    },
    available: true,
    needsVerification: false,
    phonePlaceholder: false,
    wardInfo: null,
  },
  {
    id: 'upasarpanch',
    photo: '/images/officials/upasarpanch.jpg',
    role: { mr: 'उपसरपंच', en: 'Deputy Sarpanch' },
    name: {
      mr: 'मा. श्री. मनोज धोंडीराम कांबळे',
      en: 'Shri. Manoj Dhondiram Kamble',
    },
    available: true,
    needsVerification: false,
    phonePlaceholder: false,
    wardInfo: null,
  },
  {
    id: 'gramsevak',
    photo: '/images/officials/gramsevak.jpg',
    role: {
      mr: 'ग्रामविकास अधिकारी (ग्रामसेवक / सचिव)',
      en: 'Village Development Officer (Gramsevak / Secretary)',
    },
    name: {
      mr: 'मा. श्रीम. एस. एस. शेळके',
      en: 'Smt. S. S. Shelke',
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
    role: { mr: 'क्लार्क (लिपिक)', en: 'Clerk' },
    name: { mr: 'श्री. अमिर ईलाई शिकलगार', en: 'Shri. Amir Ilai Shikalgar' },
    available: true,
  },
  {
    id: 'clerk-2',
    group: 'office',
    photo: '/images/staff/clerk-2.jpg',
    role: { mr: 'क्लार्क (लिपिक)', en: 'Clerk' },
    name: { mr: 'सौ. अश्विनी गोपाळ सुतार', en: 'Smt. Ashwini Gopal Sutar' },
    available: true,
  },
  {
    id: 'peon',
    group: 'office',
    photo: '/images/staff/peon.jpg',
    role: { mr: 'शिपाई', en: 'Peon / Office Attendant' },
    name: { mr: 'श्री. बाळासाहेब दशरथ कांबळे', en: 'Shri. Balasaheb Dashrath Kamble' },
    available: true,
  },
  {
    id: 'water-1',
    group: 'water',
    photo: '/images/staff/water-1.jpg',
    role: { mr: 'पाणीपुरवठा कर्मचारी (न. पा. पु. कर्मचारी)', en: 'Water Supply Staff' },
    name: { mr: 'श्री. जगन्नाथ ज्ञानू कुंभार', en: 'Shri. Jagannath Dnyanu Kumbhar' },
    available: true,
  },
  {
    id: 'water-2',
    group: 'water',
    photo: '/images/staff/water-2.jpg',
    role: { mr: 'पाणीपुरवठा कर्मचारी (पाणी सोडणारे)', en: 'Water Supply Operator' },
    name: { mr: 'श्री. मानसिंग सप्तसागरे', en: 'Shri. Mansing Saptasagare' },
    available: true,
  },
];

export const WARDS_DATA = Array.from({ length: 6 }, (_, index) => ({
  wardNumber: index + 1,
  memberName: { mr: `प्रभाग क्र. ${index + 1}`, en: `Ward No. ${index + 1}` },
  available: true,
}));
