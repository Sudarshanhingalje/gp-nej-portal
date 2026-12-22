const L = (mr, en) => ({ mr, en });
const photo = (name) => '/images/udyam/reference/' + name + '.jpg';

export const marketText = {
  mr: {
    eyebrow:'🌿 आपल्या गावाची डिजिटल बाजारपेठ',
    hero:'आपल्या गावातील व्यवसाय, आपल्या गावाची प्रगती!',
    intro:'नेज गावातील स्थानिक उत्पादने, घरगुती उद्योग, हस्तकला आणि विविध सेवा आता एकाच ठिकाणी. आपल्या गावातील कौशल्याला ग्राहकांपर्यंत पोहोचवूया.',
    search:'उत्पादन किंवा व्यवसाय शोधा...', searchButton:'शोधा', browse:'व्यवसाय पाहा →',
    register:'व्यवसाय नोंदणी माहिती', trust1:'थेट विक्रेत्याशी संपर्क', trust2:'स्थानिक व्यवसायांना प्राधान्य',
    photo:'आपल्या गावातील कौशल्याला नवी ओळख', categories:'व्यवसायाच्या कॅटेगरी',
    categoryNote:'तुम्हाला हवी असलेली वस्तू किंवा सेवा निवडा.', all:'सर्व पहा →', choose:'पाहण्यासाठी निवडा',
    featured:'निवडक स्थानिक व्यवसाय', featuredNote:'गावातील उद्योजक आणि सेवा पुरवठादार.',
    latest:'नवीन उत्पादने', latestNote:'उत्पादनाची माहिती थेट विक्रेत्याकडून मिळवा.',
    services:'स्थानिक सेवा', servicesNote:'गावात उपलब्ध असलेल्या सेवा शोधा.',
    directory:'सर्व स्थानिक व्यवसाय', directoryNote:'शोधा, फिल्टर करा आणि विक्रेत्याशी थेट संपर्क साधा.',
    types:['सर्व','उत्पादने','सेवा','₹५०० खाली'], sorts:['नवीन नोंदी','नावानुसार','किंमत: कमी ते जास्त','किंमत: जास्त ते कमी'],
    demo:'डेमो माहिती', view:'तपशील पहा', price:'दर माहितीसाठी संपर्क करा',
    owner:'विक्रेता', unit:'प्रमाण / दर', availability:'उपलब्धता', delivery:'डिलिव्हरी / सेवा', contact:'संपर्क',
    call:'☎ कॉल करा', share:'↗ शेअर', close:'बंद करा', copied:'लिंक कॉपी झाली.',
    noResults:'या शोधासाठी कोणतीही नोंद सापडली नाही.', retry:'दुसरा शब्द वापरून पाहा किंवा फिल्टर काढा.',
    registerTitle:'तुमचा व्यवसाय नेज उद्यमवर समाविष्ट करा!',
    registerNote:'नेज गावातील स्वयंरोजगार, घरगुती उद्योग, हस्तकला किंवा सेवा व्यवसायाची माहिती ग्रामपंचायतीच्या डिजिटल व्यवसाय निर्देशिकेमध्ये समाविष्ट करण्यासाठी संपर्क साधा.',
    registerButton:'नोंदणीसाठी संपर्क करा', contactNote:'हा डेमो विक्रेता आहे. प्रत्यक्ष संपर्क क्रमांक उपलब्ध झाल्यावर कॉल आणि WhatsApp जोडता येतील.',
    notice:'ही नोंद केवळ डिझाइन प्रात्यक्षिकासाठी आहे. ग्रामपंचायत विक्रेता किंवा पेमेंट मध्यस्थ नाही. किंमत, गुणवत्ता, उपलब्धता, डिलिव्हरी व व्यवहार यांची खात्री थेट विक्रेत्याकडून करावी.',
    location:'नेज-शिवपुरी ग्रामपंचायत · ता. हातकणंगले · जि. कोल्हापूर, महाराष्ट्र',
    disclaimer:'ही वेबसाइट स्थानिक व्यवसाय व उत्पादनांची माहिती देणारी निर्देशिका आहे. उत्पादनाची किंमत, गुणवत्ता, उपलब्धता, डिलिव्हरी आणि व्यवहार यांची जबाबदारी संबंधित विक्रेता व ग्राहक यांची असेल. ग्रामपंचायत विक्रेता किंवा पेमेंट मध्यस्थ नाही.'
  },
  en: {
    eyebrow:'🌿 Our village digital marketplace', hero:'Our village businesses, our village progress!',
    intro:'Discover Nej village’s local products, home industries, crafts and services in one place. Help bring village skills to customers.',
    search:'Search products or businesses...', searchButton:'Search', browse:'Browse businesses →',
    register:'Business registration information', trust1:'Contact sellers directly', trust2:'Local businesses first',
    photo:'A new platform for village skills', categories:'Business categories', categoryNote:'Choose the goods or services you need.',
    all:'See all →', choose:'Select to explore', featured:'Featured local businesses', featuredNote:'Village entrepreneurs and service providers.',
    latest:'New products', latestNote:'Get product information directly from the seller.',
    services:'Local services', servicesNote:'Find services available in the village.',
    directory:'All local businesses', directoryNote:'Search, filter and contact sellers directly.',
    types:['All','Products','Services','Under ₹500'], sorts:['Newest','Name','Price: low to high','Price: high to low'],
    demo:'Demo information', view:'View details', price:'Contact for price', owner:'Seller', unit:'Quantity / rate',
    availability:'Availability', delivery:'Delivery / service', contact:'Contact',
    call:'☎ Call', share:'↗ Share', close:'Close', copied:'Link copied.',
    noResults:'No listings found for this search.', retry:'Try another word or remove filters.',
    registerTitle:'Include your business on Nej Udyam!',
    registerNote:'Contact the Gram Panchayat to include information about village self-employment, home industries, crafts or services in the digital directory.',
    registerButton:'Contact for registration', contactNote:'This is a demo seller. Call and WhatsApp can be added when real contact details are available.',
    notice:'This entry is a design demonstration. The Gram Panchayat is not a seller or payment intermediary. Confirm price, quality, availability, delivery and transactions directly with the seller.',
    location:'Nej-Shivpuri Gram Panchayat · Hatkanangale · Kolhapur, Maharashtra',
    disclaimer:'This website is a directory of local businesses and products. Sellers and customers are responsible for price, quality, availability, delivery and transactions. The Gram Panchayat is not a seller or payment intermediary.'
  }
};

export const marketCategories = [
  ['food','🍲',L('खाद्यपदार्थ व घरगुती उद्योग','Food & home industries')],
  ['garments','🧵',L('कपडे, शिवणकाम व गारमेंट','Clothing & tailoring')],
  ['craft','🪔',L('हस्तकला व सजावट','Crafts & decoration')],
  ['events','🎪',L('कार्यक्रम व इव्हेंट सेवा','Events & services')],
  ['technical','🛠️',L('शेती, बांधकाम व तांत्रिक सेवा','Agriculture & technical services')],
  ['other','🌱',L('इतर स्थानिक व्यवसाय','Other local businesses')]
];

export const marketServices = [
  ['🎪',L('मंडप व डेकोरेशन','Tents & decoration'),L('कार्यक्रमासाठी सजावट व व्यवस्था','Event decoration and arrangements')],
  ['🔊',L('साउंड सिस्टम','Sound systems'),L('डॉल्बी व ध्वनी व्यवस्था','Audio arrangements')],
  ['🚜',L('ट्रॅक्टर व शेती','Tractors & farming'),L('शेतीसंबंधित सेवा','Agricultural services')],
  ['🧱',L('बांधकाम सेवा','Construction services'),L('गवंडी, इलेक्ट्रिशियन, प्लंबिंग','Masonry, electrical and plumbing')]
];

export const marketEntries = [
  { id:'d1', type:'product', category:'food', badge:L('लोकप्रिय','Popular'), name:L('घरगुती मसाला – नमुना','Homemade spice mix – sample'),
    owner:L('डेमो विक्रेता','Demo seller'), description:L('घरगुती पद्धतीने तयार केलेल्या मसाल्याचे हे केवळ डेमो वर्णन आहे. प्रत्यक्ष माहिती विक्रेत्याकडून घ्यावी.','Illustrative homemade spice mix. Ask the seller for actual details.'),
    price:150, old:180, unit:L('200 ग्रॅम','200 grams'), availability:L('उदाहरण उपलब्धता','Example availability'),
    delivery:L('डिलिव्हरीची माहिती विक्रेत्याकडून घ्या','Ask the seller about delivery'),
    images:[photo('spices'),photo('spices-extra')], keywords:'मसाले चटणी खाद्यपदार्थ spices food' },
  { id:'d2', type:'product', category:'craft', badge:L('हस्तनिर्मित','Handmade'), name:L('हस्तनिर्मित कापडी बॅग – नमुना','Handmade bag – sample'),
    owner:L('डेमो कारागीर','Demo artisan'), description:L('स्थानिक हस्तकलेचे प्रात्यक्षिक कार्ड. हा प्रत्यक्ष विक्रेता किंवा उत्पादनाचा दावा नाही.','An illustrative craft listing, not an actual seller or product.'),
    price:450, old:600, unit:L('१ नग','1 piece'), availability:L('उदाहरण उपलब्धता','Example availability'),
    delivery:L('विक्रेत्याकडून तपासा','Check with the seller'), images:[photo('bag')], keywords:'बॅग ज्यूट हस्तकला bag craft' },
  { id:'d3', type:'product', category:'food', badge:L('घरगुती','Home-made'), name:L('घरगुती पापड – नमुना','Homemade papad – sample'),
    owner:L('डेमो गृहउद्योग','Demo home enterprise'), description:L('घरगुती उत्पादनासाठी डेमो माहिती. प्रत्यक्ष घटक व किंमत विक्रेत्याने द्यावी.','Illustrative home product. Ask the seller about ingredients and price.'),
    unit:L('पॅक','Pack'), availability:L('माहिती उपलब्ध नाही','Availability unknown'), delivery:L('माहिती उपलब्ध नाही','Delivery unknown'),
    images:[photo('papad')], keywords:'पापड लोणचे घरगुती papad food' },
  { id:'d4', type:'service', category:'events', badge:L('स्थानिक सेवा','Local Service'), name:L('मंडप व कार्यक्रम सजावट – नमुना','Event decoration – sample'),
    owner:L('डेमो सेवा पुरवठादार','Demo service provider'), description:L('लग्न व कार्यक्रमांसाठी मंडप आणि सजावट सेवेचे डेमो कार्ड. प्रत्यक्ष सेवा तपशील विक्रेत्याकडून घ्या.','Illustrative event decoration service. Ask the provider for actual details.'),
    unit:L('कार्यक्रमानुसार','Per event'), availability:L('माहिती उपलब्ध नाही','Availability unknown'),
    delivery:L('सेवा क्षेत्र विक्रेत्याकडून तपासा','Check the service area with the provider'), images:[photo('events')], keywords:'मंडप डेकोरेशन कार्यक्रम decoration events' },
  { id:'d5', type:'service', category:'technical', name:L('इलेक्ट्रिशियन सेवा – नमुना','Electrician service – sample'),
    owner:L('डेमो सेवा पुरवठादार','Demo service provider'), description:L('स्थानिक इलेक्ट्रिकल कामांसाठी नमुना सेवा नोंद. प्रत्यक्ष उपलब्धता तपासा.','Illustrative local electrical service. Confirm availability with the provider.'),
    unit:L('कामानुसार','Per job'), availability:L('माहिती उपलब्ध नाही','Availability unknown'),
    delivery:L('नेज परिसर (डेमो)','Nej area (demo)'), images:[photo('electric')], keywords:'इलेक्ट्रिशियन वायरिंग तांत्रिक electrician wiring' },
  { id:'d6', type:'product', category:'garments', name:L('शिवणकाम व टेलरिंग – नमुना','Tailoring – sample'),
    owner:L('डेमो कारागीर','Demo artisan'), description:L('शिवणकाम सेवेचे प्रात्यक्षिक कार्ड. दर व कामाची माहिती विक्रेत्याकडून घ्या.','Illustrative tailoring listing. Ask the seller for rates and work details.'),
    unit:L('ऑर्डरनुसार','Per order'), availability:L('माहिती उपलब्ध नाही','Availability unknown'), delivery:L('लागू नाही','Not applicable'),
    images:[photo('tailoring')], keywords:'टेलरिंग कपडे शिवणकाम tailoring clothing' }
];
