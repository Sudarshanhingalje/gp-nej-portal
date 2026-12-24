export const OFFICIAL_LOGOS = {
  emblemIndia: {
    src: '/images/logos/emblem-india.svg',
    width: 48,
    height: 76,
    alt: {
      mr: 'भारत राष्ट्रचिन्ह — सत्यमेव जयते',
      en: 'National Emblem of India — Satyameva Jayate',
    },
  },
  sealMaharashtra: {
    src: '/images/logos/seal-maharashtra.png',
    width: 56,
    height: 56,
    alt: {
      mr: 'महाराष्ट्र शासन अधिकृत राजमुद्रा',
      en: 'Official Seal of Government of Maharashtra',
    },
  },
  zpKolhapur: {
    src: '/images/logos/zp-kolhapur.png',
    width: 56,
    height: 56,
    alt: {
      mr: 'कोल्हापूर जिल्हा परिषद अधिकृत चिन्ह',
      en: 'Official Emblem of Zilla Parishad Kolhapur',
    },
  },
  gpNej: {
    src: '/images/logos/gp-nej-logo.svg',
    width: 56,
    height: 56,
    alt: {
      mr: 'ग्रामपंचायत नेज अधिकृत बोधचिन्ह',
      en: 'Official Logo of Gram Panchayat Nej',
    },
  },
};

export const HERO_SLIDES = [
  {
    id: 'slide-gp-office',
    src: '/images/gp-office-nej.png?v=1',
    width: 1280,
    height: 720,
    isSample: false,
    topLabel: {
      mr: 'ग्रामपंचायत कार्यालय, नेज',
      en: 'Gram Panchayat Office, Nej',
    },
    alt: {
      mr: 'ग्रामपंचायत कार्यालय मौजे नेज – शिवपुरी, ता. हातकणंगले, जि. कोल्हापूर',
      en: 'Gram Panchayat Office Mauje Nej - Shivpuri, Tal. Hatkanangle, Dist. Kolhapur',
    },
    caption: {
      mr: 'ग्रामपंचायत कार्यालय मौजे नेज – शिवपुरी, ता. हातकणंगले, जि. कोल्हापूर',
      en: 'Gram Panchayat Office Mauje Nej – Shivpuri, Kolhapur',
    },
  },
  {
    id: 'slide-harit-gp',
    src: '/images/hero-harit-gp.jpg?v=1',
    width: 1280,
    height: 720,
    isSample: false,
    topLabel: {
      mr: 'हरित ग्रामपंचायत',
      en: 'Harit Gram Panchayat',
    },
    alt: {
      mr: 'हरित ग्रामपंचायत नेज — गावाचे विहंगम दृश्य',
      en: 'Harit Gram Panchayat Nej — Aerial Village View',
    },
    caption: {
      mr: 'हरित ग्रामपंचायत',
      en: 'Harit Gram Panchayat',
    },
  },
  {
    id: 'slide-1',
    src: '/images/slide-village-gate.jpg',
    width: 1280,
    height: 720,
    isSample: true,
    alt: {
      mr: 'नेज गावातील ग्रामीण रस्ता व हिरवीगार झाडी (नमुना प्रतिमा)',
      en: 'Rural village street and green trees representing Nej village (Sample Image)',
    },
    caption: {
      mr: 'स्वच्छ व हरित ग्रामपंचायत नेज — नमुना दृश्य',
      en: 'Clean and Green Gram Panchayat Nej — Sample View',
    },
  },
  {
    id: 'slide-2',
    src: '/images/slide-agriculture.jpg',
    width: 1280,
    height: 720,
    isSample: true,
    alt: {
      mr: 'कोल्हापूर परिसरातील शेती व सिंचन कालवा (नमुना प्रतिमा)',
      en: 'Agricultural fields and irrigation canal in Kolhapur region (Sample Image)',
    },
    caption: {
      mr: 'सिंचित शेती व ग्रामीण समृद्धी — नमुना दृश्य',
      en: 'Irrigated Agriculture and Rural Prosperity — Sample View',
    },
  },
];

import { MEDIA_MANIFEST } from '../config/mediaManifest';

export const CHATBOT_MEDIA = MEDIA_MANIFEST.chatbot;

export const PRIDE_MEDIA = MEDIA_MANIFEST.pride;
