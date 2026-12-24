import { MEDIA_MANIFEST } from '../config/mediaManifest';

const images = MEDIA_MANIFEST.newsMedia.articleImages;

export const NEWS_MEDIA_ITEMS = [
  {
    id: 'sample-news-01',
    type: 'news',
    date: { mr: 'नमुना नोंद • डिसेंबर २०२६', en: 'Sample entry • December 2026' },
    title: { mr: 'ग्रामविकास उपक्रमांची नमुना बातमी', en: 'Sample news about village development initiatives' },
    summary: {
      mr: 'ही डेमो नोंद आहे. अधिकृत मजकूर, तारीख आणि छायाचित्र मिळाल्यावर येथे प्रसिद्ध करता येईल.',
      en: 'This is a demo entry. Official copy, date and photograph can be published here when available.',
    },
    image: images[0],
    alt: { mr: 'विकासकामाचे नमुना छायाचित्र', en: 'Sample development work photograph' },
  },
  {
    id: 'sample-press-01',
    type: 'press',
    date: { mr: 'नमुना कात्रण • डिसेंबर २०२६', en: 'Sample clipping • December 2026' },
    title: { mr: 'नेजमधील विकासकामांवर विशेष वार्ता', en: 'Feature story about development works in Nej' },
    summary: {
      mr: 'वृत्तपत्र कात्रणाचा नमुना आराखडा. हे कोणत्याही प्रत्यक्ष वृत्तपत्रातील प्रसिद्धी नाही.',
      en: 'A sample newspaper-clipping layout. This is not coverage from an actual newspaper.',
    },
    image: images[1],
    alt: { mr: 'विकासकामाचे नमुना छायाचित्र', en: 'Sample development work photograph' },
  },
  {
    id: 'sample-news-02',
    type: 'news',
    date: { mr: 'नमुना नोंद • नोव्हेंबर २०२६', en: 'Sample entry • November 2026' },
    title: { mr: 'ग्रामस्थांच्या सहभागातून विकासकामे', en: 'Community participation in village development' },
    summary: {
      mr: 'नागरिक सहभाग आणि ग्रामविकास याविषयीच्या बातमीसाठी हा नमुना मजकूर आहे.',
      en: 'Sample copy for a story about community participation and village development.',
    },
    image: images[2],
    alt: { mr: 'ग्रामविकास उपक्रमाचे नमुना छायाचित्र', en: 'Sample village initiative photograph' },
  },
  {
    id: 'sample-press-02',
    type: 'press',
    date: { mr: 'नमुना कात्रण • ऑक्टोबर २०२६', en: 'Sample clipping • October 2026' },
    title: { mr: 'ग्रामपंचायत उपक्रमांची नमुना प्रसिद्धी', en: 'Sample press coverage of Gram Panchayat initiatives' },
    summary: {
      mr: 'मूळ कात्रण मिळाल्यावर फोटो, प्रकाशन तारीख आणि पडताळलेला स्रोत-दुवा येथे जोडता येईल.',
      en: 'The original clipping, publication date and verified source link can be added here.',
    },
    image: images[0],
    alt: { mr: 'वृत्तपत्र प्रसिद्धीसाठी नमुना छायाचित्र', en: 'Sample image for press coverage' },
  },
];