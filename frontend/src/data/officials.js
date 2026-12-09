export const OFFICIALS_DATA = [
  {
    id: 'sarpanch',
    role: { mr: 'सरपंच', en: 'Sarpanch', hi: 'सरपंच' },
    name: {
      mr: 'दीपली सदाशिव गोंधळी',
      en: 'Dipali Sadashiv Gondhali',
      hi: 'दीपाली सदाशिव गोंधळी',
    },
    available: true,
    needsVerification: true,
    phonePlaceholder: true,
    wardInfo: null,
  },
  {
    id: 'upasarpanch',
    role: { mr: 'उपसरपंच', en: 'Deputy Sarpanch', hi: 'उपसरपंच' },
    name: {
      mr: 'नोंद उपलब्ध नाही',
      en: 'Record not available',
      hi: 'रिकॉर्ड उपलब्ध नहीं है',
    },
    available: false,
    needsVerification: false,
    phonePlaceholder: true,
    wardInfo: null,
  },
  {
    id: 'secretary',
    role: { mr: 'ग्रामपंचायत सचिव', en: 'Gram Panchayat Secretary', hi: 'ग्राम पंचायत सचिव' },
    name: {
      mr: 'स्वाती लगमण्णा शेलके',
      en: 'Swati Lagmanna Shelke',
      hi: 'स्वाती लगमण्णा शेलके',
    },
    available: true,
    needsVerification: true,
    phonePlaceholder: true,
    wardInfo: null,
  },
  {
    id: 'gramsevak',
    role: {
      mr: 'ग्रामसेवक / ग्रामविकास अधिकारी',
      en: 'Gramsevak / Village Development Officer',
      hi: 'ग्रामसेवक / ग्राम विकास अधिकारी',
    },
    name: {
      mr: 'नोंद उपलब्ध नाही',
      en: 'Record not available',
      hi: 'रिकॉर्ड उपलब्ध नहीं है',
    },
    available: false,
    needsVerification: false,
    phonePlaceholder: true,
    wardInfo: null,
  },
];

export const STAFF_DATA = [
  {
    id: 'clerk',
    role: { mr: 'लिपिक', en: 'Clerk', hi: 'लिपिक' },
    name: { mr: 'नोंद उपलब्ध नाही', en: 'Record not available', hi: 'रिकॉर्ड उपलब्ध नहीं है' },
    available: false,
  },
  {
    id: 'water-operator',
    role: { mr: 'पाणीपुरवठा कर्मचारी', en: 'Water Supply Operator', hi: 'जल आपूर्ति कर्मचारी' },
    name: { mr: 'नोंद उपलब्ध नाही', en: 'Record not available', hi: 'रिकॉर्ड उपलब्ध नहीं है' },
    available: false,
  },
];

export const WARDS_DATA = Array.from({ length: 6 }, (_, index) => ({
  wardNumber: index + 1,
  memberName: {
    mr: 'नोंद उपलब्ध नाही',
    en: 'Record not available',
    hi: 'रिकॉर्ड उपलब्ध नहीं है',
  },
  available: false,
}));
