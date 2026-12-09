export const CERTIFICATES_DATA = [
  {
    id: 'birth',
    title: { mr: 'जन्म दाखला', en: 'Birth Certificate', hi: 'जन्म प्रमाणपत्र' },
    authority: {
      mr: 'ग्रामपंचायत नेज (जन्म-मृत्यू नोंदणी निबंधक)',
      en: 'Gram Panchayat Nej (Registrar of Births & Deaths)',
      hi: 'ग्राम पंचायत नेज (जन्म-मृत्यु पंजीकरण निबंधक)',
    },
    eligibility: {
      mr: 'नेज ग्रामपंचायत कार्यक्षेत्रात जन्मलेल्या बालकाचे पालक किंवा कायदेशीर वारस.',
      en: 'Parents or legal guardians of a child born within Nej GP jurisdiction.',
      hi: 'नेज ग्राम पंचायत क्षेत्र में जन्मे बच्चे के माता-पिता या कानूनी अभिभावक।',
    },
    documents: {
      mr: 'रुग्णालयाचा जन्म दाखला / वैद्यकीय नोंद, पालकांचे ओळखपत्र, पत्ता पुरावा.',
      en: 'Hospital birth slip / medical record, parents ID proof, address proof.',
      hi: 'अस्पताल जन्म पर्ची / चिकित्सा अभिलेख, माता-पिता का पहचान पत्र, पता प्रमाण।',
    },
    process: {
      mr: '२१ दिवसांच्या आत ग्रामपंचायत कार्यालयात किंवा CRS / आपले सरकार पोर्टलवर नोंदणी करणे आवश्यक.',
      en: 'Register within 21 days at GP office or via CRS / Aaple Sarkar portal.',
      hi: '२१ दिनों के भीतर ग्राम पंचायत कार्यालय या CRS / आपले सरकार पोर्टल पर पंजीकरण आवश्यक।',
    },
    fee: { mr: 'शासकीय नियमानुसार (नमुना तपशील)', en: 'As per govt rules (Sample)', hi: 'सरकारी नियमों के अनुसार (नमूना)' },
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in/',
  },
  {
    id: 'death',
    title: { mr: 'मृत्यू दाखला', en: 'Death Certificate', hi: 'मृत्यु प्रमाणपत्र' },
    authority: {
      mr: 'ग्रामपंचायत नेज (जन्म-मृत्यू नोंदणी निबंधक)',
      en: 'Gram Panchayat Nej (Registrar of Births & Deaths)',
      hi: 'ग्राम पंचायत नेज (जन्म-मृत्यु पंजीकरण निबंधक)',
    },
    eligibility: {
      mr: 'नेज हद्दीत मृत्यू झालेल्या व्यक्तीचे जवळचे नातेवाईक.',
      en: 'Next of kin of a person deceased within Nej village limits.',
      hi: 'नेज सीमा के भीतर मृत व्यक्ति के निकटतम परिजन।',
    },
    documents: {
      mr: 'वैद्यकीय मृत्यू प्रमाणपत्र / स्मशानभूमी नोंद, अर्जदाराचे ओळखपत्र.',
      en: 'Medical cause of death certificate / cremation record, applicant ID proof.',
      hi: 'चिकित्सा मृत्यु प्रमाणपत्र / श्मशान अभिलेख, आवेदक का पहचान पत्र।',
    },
    process: {
      mr: '२१ दिवसांच्या आत ग्रामपंचायत कार्यालयात अर्ज सादर करावा.',
      en: 'Submit application at the Gram Panchayat office within 21 days.',
      hi: '२१ दिनों के भीतर ग्राम पंचायत कार्यालय में आवेदन जमा करें।',
    },
    fee: { mr: 'शासकीय नियमानुसार (नमुना तपशील)', en: 'As per govt rules (Sample)', hi: 'सरकारी नियमों के अनुसार (नमूना)' },
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in/',
  },
  {
    id: 'residence',
    title: { mr: 'रहिवासी दाखला', en: 'Residence Certificate', hi: 'निवास प्रमाणपत्र' },
    authority: {
      mr: 'ग्रामपंचायत नेज / तहसील कार्यालय (वापरानुसार)',
      en: 'Gram Panchayat Nej / Tehsil Office (as applicable)',
      hi: 'ग्राम पंचायत नेज / तहसील कार्यालय (आवश्यकतानुसार)',
    },
    eligibility: {
      mr: 'नेज गावात कायदेशीररीत्या वास्तव्य असलेले नागरिक.',
      en: 'Citizens legally residing in Nej village.',
      hi: 'नेज गाँव में वैध रूप से निवास करने वाले नागरिक।',
    },
    documents: {
      mr: 'रेशन कार्ड / आधार ओळखपत्र पुरावा, घरपट्टी पावती, पासपोर्ट फोटो.',
      en: 'Ration card / identity proof, house tax receipt, passport photo.',
      hi: 'राशन कार्ड / पहचान प्रमाण, गृहकर रसीद, पासपोर्ट फोटो।',
    },
    process: {
      mr: 'स्थानिक रहिवासी दाखल्यासाठी ग्रामपंचायतीत व शासकीय अधिवासासाठी आपले सरकार / सेतू केंद्रात अर्ज.',
      en: 'Apply at GP office for local proof or Aaple Sarkar / Setu for Domicile.',
      hi: 'स्थानीय निवास हेतु ग्राम पंचायत में एवं सरकारी अधिवास हेतु आपले सरकार / सेतु पर आवेदन।',
    },
    fee: { mr: 'शासकीय नियमानुसार (पडताळणी आवश्यक)', en: 'As per govt rules (Verification needed)', hi: 'सरकारी नियमों के अनुसार (सत्यापन आवश्यक)' },
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in/',
  },
  {
    id: 'marriage',
    title: { mr: 'विवाह नोंदणी प्रमाणपत्र', en: 'Marriage Registration Certificate', hi: 'विवाह पंजीकरण प्रमाणपत्र' },
    authority: {
      mr: 'ग्रामपंचायत नेज (अधिकृत विवाह निबंधक) / दुय्यम निबंधक कार्यालय',
      en: 'Gram Panchayat Nej (Authorized Marriage Registrar) / Sub-Registrar',
      hi: 'ग्राम पंचायत नेज (अधिकृत विवाह निबंधक) / उप-निबंधक कार्यालय',
    },
    eligibility: {
      mr: 'नेज हद्दीत विवाह झालेले किंवा रहिवासी असलेले वधू-वर (कायदेशीर वयोमर्यादा पूर्ण).',
      en: 'Bride and groom married or residing in Nej (meeting legal age criteria).',
      hi: 'नेज सीमा में विवाहित या निवासी वर-वधू (वैध आयु पूर्ण)।',
    },
    documents: {
      mr: 'विवाह पत्रिका, वय व ओळख पुरावा, दोन साक्षीदारांची ओळखपत्रे, संयुक्त छायाचित्र.',
      en: 'Wedding card, age & ID proofs, two witnesses ID proofs, joint photo.',
      hi: 'विवाह पत्रिका, आयु व पहचान प्रमाण, दो गवाहों के पहचान पत्र, संयुक्त फोटो।',
    },
    process: {
      mr: 'विहित नमुन्यातील अर्ज, साक्षीदारांच्या स्वाक्षरीसह ग्रामपंचायत कार्यालयात सादर करावा.',
      en: 'Submit prescribed application form with witness signatures at GP office.',
      hi: 'निर्धारित आवेदन प्रपत्र गवाहों के हस्ताक्षर सहित ग्राम पंचायत कार्यालय में जमा करें।',
    },
    fee: { mr: 'शासकीय नियमानुसार (पडताळणी आवश्यक)', en: 'As per govt rules (Verification needed)', hi: 'सरकारी नियमों के अनुसार (सत्यापन आवश्यक)' },
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in/',
  },
  {
    id: 'other',
    title: { mr: 'उत्पन्न, जात व इतर दाखले (विभाग स्पष्टीकरण)', en: 'Income, Caste & Other Certificates (Department Guide)', hi: 'आय, जाति व अन्य प्रमाणपत्र (विभाग मार्गदर्शिका)' },
    authority: {
      mr: 'तहसीलदार / उपविभागीय अधिकारी (SDO) / सेतू केंद्र (ग्रामपंचायत देत नाही)',
      en: 'Tehsildar / SDO / Setu Kendra (NOT issued directly by Gram Panchayat)',
      hi: 'तहसीलदार / उपविभागीय अधिकारी (SDO) / सेतु केंद्र (ग्राम पंचायत द्वारा जारी नहीं)',
    },
    eligibility: {
      mr: 'शासकीय निकषांनुसार पात्र नागरिक.',
      en: 'Eligible citizens as per Government of Maharashtra norms.',
      hi: 'महाराष्ट्र शासन के मानदंडों के अनुसार पात्र नागरिक।',
    },
    documents: {
      mr: 'तलाठी अहवाल, शिधापत्रिका, ओळखपत्र, शैक्षणिक/उत्पन्न पुरावे.',
      en: 'Talathi report, ration card, ID proof, educational/income proofs.',
      hi: 'तलाठी रिपोर्ट, राशन कार्ड, पहचान पत्र, शैक्षणिक/आय प्रमाण।',
    },
    process: {
      mr: 'हे दाखले ग्रामपंचायतीऐवजी आपले सरकार पोर्टल किंवा हातकणंगले तहसील/सेतू केंद्राद्वारे दिले जातात.',
      en: 'Issued through Aaple Sarkar portal or Hatkanangle Tehsil / Setu Kendra, not GP.',
      hi: 'ये प्रमाणपत्र ग्राम पंचायत के बजाय आपले सरकार पोर्टल या हातकणंगले तहसील/सेतु केंद्र से जारी होते हैं।',
    },
    fee: { mr: 'शासकीय सेतू दरानुसार', en: 'As per Govt Setu rates', hi: 'सरकारी सेतु दरों के अनुसार' },
    portalUrl: 'https://aaplesarkar.mahaonline.gov.in/',
  },
];
