import { MEDIA_MANIFEST } from '../../config/mediaManifest';

// Add one to five independently described products per listing as data becomes available.
const extraProducts = {
  d1: [{
    id:'d1-2', image:MEDIA_MANIFEST.udyam.businesses.d1[1],
    name:{ mr:'मसाला मिश्रण – दुसरा नमुना', en:'Spice blend – second sample' },
    description:{ mr:'मसाला मिश्रणाचा स्वतंत्र प्रात्यक्षिक नमुना. प्रत्यक्ष माहिती विक्रेत्याकडून घ्या.', en:'A separate illustrative spice blend. Ask the seller for actual details.' },
    unit:{ mr:'माहिती उपलब्ध नाही', en:'Quantity unknown' }
  }]
};

export function productsFor(entry) {
  const first = {
    id:entry.id + '-1', image:entry.images[0], name:entry.name,
    description:entry.description, price:entry.price, old:entry.old,
    unit:entry.unit, availability:entry.availability, delivery:entry.delivery
  };
  return (entry.products || [first, ...(extraProducts[entry.id] || [])]).slice(0, 5);
}

export const popupText = {
  mr:{ products:'उत्पादने निवडा', shareWhatsApp:'WhatsApp वर शेअर करा',
    shareInstagram:'Instagram वर शेअर करा', copy:'लिंक कॉपी करा',
    instagramNote:'लिंक कॉपी झाली. Instagram मध्ये शेअर करा.',
    unavailable:'संपर्क क्रमांक उपलब्ध नाही', social:'सोशल मीडिया',
    noSocial:'सोशल मीडिया लिंक उपलब्ध नाही', shareFailed:'लिंक कॉपी करता आली नाही.',
    website:'वेबसाईट' },
  en:{ products:'Select a product', shareWhatsApp:'Share on WhatsApp',
    shareInstagram:'Share on Instagram', copy:'Copy link',
    instagramNote:'Link copied. Share it in Instagram.',
    unavailable:'Contact number unavailable', social:'Social media',
    noSocial:'No social links available', shareFailed:'Could not copy the link.',
    website:'Website' }
};
