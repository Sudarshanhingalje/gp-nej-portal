export const DIGNITARIES_HEADER = {
  eyebrow: { mr: 'नेतृत्व', en: 'Leadership' },
  title: { mr: 'माननीय पदाधिकारी', en: 'Honourable Dignitaries' },
  subtitle: {
    mr: 'नेज ग्रामपंचायतीशी संबंधित शासन, प्रशासन आणि लोकप्रतिनिधी',
    en: 'State Government, District & Taluka Administration, and People’s Representatives',
  },
};

export const DIGNITARY_TIERS = [
  {
    id: 'state',
    label: { mr: 'महाराष्ट्र शासन', en: 'Government of Maharashtra' },
    featured: true,
    rows: [
      [
        {
          id: 'fadnavis',
          name: { mr: 'श्री. देवेंद्र फडणवीस', en: 'Shri. Devendra Fadnavis' },
          role: { mr: 'माननीय मुख्यमंत्री', en: 'Hon. Chief Minister' },
          initial: { mr: 'दे', en: 'DF' },
          img: '/images/dignitaries/chief-minister-maharashtra.jpg',
        },
        {
          id: 'shinde',
          name: { mr: 'श्री. एकनाथ शिंदे', en: 'Shri. Eknath Shinde' },
          role: { mr: 'माननीय उपमुख्यमंत्री', en: 'Hon. Deputy Chief Minister' },
          initial: { mr: 'ए', en: 'ES' },
          img: '/images/dignitaries/deputy-cm-1-maharashtra.jpg',
        },
        {
          id: 'sunetra-pawar',
          name: { mr: 'श्रीमती सुनेत्रा अजित पवार', en: 'Smt. Sunetra Ajit Pawar' },
          role: { mr: 'माननीय उपमुख्यमंत्री', en: 'Hon. Deputy Chief Minister' },
          initial: { mr: 'सु', en: 'SP' },
          img: '/images/dignitaries/deputy-cm-2-maharashtra.jpg',
        },
      ],
      [
        {
          id: 'gore',
          name: { mr: 'श्री. जयकुमार गोरे', en: 'Shri. Jaykumar Gore' },
          role: { mr: 'मंत्री, ग्रामविकास व पंचायतराज', en: 'Minister, Rural Development & PR' },
          initial: { mr: 'ज', en: 'JG' },
          img: '/images/dignitaries/rural-development-minister.jpg',
        },
        {
          id: 'kadam',
          name: { mr: 'श्री. योगेश कदम', en: 'Shri. Yogesh Kadam' },
          role: { mr: 'राज्यमंत्री, ग्रामविकास', en: 'Minister of State, Rural Development' },
          initial: { mr: 'यो', en: 'YK' },
          img: '/images/dignitaries/rural-development-mos.jpg',
        },
        {
          id: 'pulkundwar',
          name: { mr: 'डॉ. चंद्रकांत पुलकुंडवार (IAS)', en: 'Dr. Chandrakant Pulkundwar (IAS)' },
          role: { mr: 'सचिव, ग्रामविकास', en: 'Secretary, Rural Development' },
          initial: { mr: 'चं', en: 'CP' },
          img: '/images/dignitaries/rural-development-secretary.jpg',
        },
      ],
    ],
  },
  {
    id: 'district',
    label: { mr: 'कोल्हापूर जिल्हा', en: 'Kolhapur District' },
    rows: [
      [
        {
          id: 'abitkar',
          name: { mr: 'श्री. प्रकाश आबिटकर', en: 'Shri. Prakash Abitkar' },
          role: { mr: 'पालकमंत्री', en: 'Guardian Minister' },
          initial: { mr: 'प्र', en: 'PA' },
          img: '/images/dignitaries/guardian-minister-kolhapur.jpg',
        },
        {
          id: 'misal',
          name: { mr: 'श्रीमती माधुरी मिसाळ', en: 'Smt. Madhuri Misal' },
          role: { mr: 'सहपालकमंत्री', en: 'Co-Guardian Minister' },
          initial: { mr: 'मा', en: 'MM' },
          img: '/images/dignitaries/co-guardian-minister-kolhapur.jpg',
        },
        {
          id: 'khot',
          name: { mr: 'श्रीमती शिल्पा खोत', en: 'Smt. Shilpa Khot' },
          role: { mr: 'अध्यक्षा, जिल्हा परिषद', en: 'President, Zilla Parishad' },
          initial: { mr: 'शि', en: 'SK' },
          img: '/images/dignitaries/zp-president-kolhapur.jpg',
        },
        {
          id: 'jasmine',
          name: { mr: 'डॉ. जास्मिन', en: 'Dr. Jasmine' },
          role: { mr: 'मुख्य कार्यकारी अधिकारी', en: 'Chief Executive Officer (CEO)' },
          initial: { mr: 'जा', en: 'DJ' },
          img: '/images/dignitaries/zp-ceo-kolhapur-demo.jpg',
        },
        {
          id: 'rathod',
          name: { mr: 'डॉ. विजय राठोड', en: 'Dr. Vijay Rathod' },
          role: { mr: 'जिल्हाधिकारी', en: 'District Collector' },
          initial: { mr: 'वि', en: 'VR' },
          img: '/images/dignitaries/district-collector-kolhapur-demo.jpg',
        },
      ],
    ],
  },
  {
    id: 'taluka',
    label: { mr: 'हातकणंगले तालुका', en: 'Hatkanangle Taluka' },
    rows: [
      [
        {
          id: 'biranje',
          name: { mr: 'श्रीमती अश्विनी बिरांजे', en: 'Smt. Ashwini Biranje' },
          role: { mr: 'सभापती, पंचायत समिती', en: 'Chairperson, Panchayat Samiti' },
          initial: { mr: 'अ', en: 'AB' },
          img: '/images/dignitaries/panchayat-samiti-chairperson-hatkanangle.jpg',
        },
        {
          id: 'kamble',
          name: { mr: 'श्री. संतोष कांबळे', en: 'Shri. Santosh Kamble' },
          role: { mr: 'उपसभापती, पंचायत समिती', en: 'Deputy Chairperson, Panchayat Samiti' },
          initial: { mr: 'सं', en: 'SK' },
          img: '/images/dignitaries/panchayat-samiti-deputy-hatkanangle-demo.jpg',
        },
        {
          id: 'mokashi',
          name: { mr: 'शबानाबेगम मोकाशी', en: 'Shabanabegam Mokashi' },
          role: { mr: 'गटविकास अधिकारी (BDO)', en: 'Block Development Officer (BDO)' },
          initial: { mr: 'श', en: 'SM' },
          img: '/images/dignitaries/bdo-hatkanangle-demo.jpg',
        },
      ],
    ],
  },
  {
    id: 'representatives',
    label: { mr: 'आपले लोकप्रतिनिधी', en: 'People’s Representatives' },
    rows: [
      [
        {
          id: 'dhairyasheel-mane',
          name: { mr: 'श्री. धैर्यशील माने', en: 'Shri. Dhairyasheel Mane' },
          role: { mr: 'खासदार, हातकणंगले', en: 'Member of Parliament, Hatkanangle' },
          initial: { mr: 'धै', en: 'DM' },
          img: '/images/dignitaries/mp-hatkanangle.jpg',
        },
        {
          id: 'ashokrao-mane',
          name: { mr: 'डॉ. अशोकराव माने (बापू)', en: 'Dr. Ashokrao Mane (Bapu)' },
          role: { mr: 'आमदार, हातकणंगले', en: 'Member of Legislative Assembly, Hatkanangle' },
          initial: { mr: 'अ', en: 'AM' },
          img: '/images/dignitaries/mla-hatkanangle-demo.jpg',
        },
      ],
    ],
  },
];
