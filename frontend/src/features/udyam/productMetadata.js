import { SITE_CONFIG } from '../../config/site.config.js';

export const productPath = (businessId, productId) =>
  '/nej-udyam/business/' + encodeURIComponent(businessId) + '/product/' + encodeURIComponent(productId);

export const publicProductUrl = (businessId, productId) =>
  SITE_CONFIG.baseUrl + productPath(businessId, productId);

export function productMetadata(entry, product, origin, lang = 'mr') {
  const url = origin + productPath(entry.id, product.id);
  const image = new URL(product.image, origin).href;
  const title = product.name[lang] + ' | ' + (lang === 'mr' ? 'नेज उद्यम' : 'Nej Udyam');
  const description = product.description[lang];
  const schema = {
    '@context':'https://schema.org',
    '@graph':[
      { '@type':entry.type === 'service' ? 'Service' : 'Product',
        name:product.name[lang], description, image, url,
        ...(product.price != null && entry.type !== 'service'
          ? { offers:{ '@type':'Offer', price:product.price, priceCurrency:'INR', url } } : {}) },
      { '@type':'BreadcrumbList', itemListElement:[
        { '@type':'ListItem', position:1, name:lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', item:origin },
        { '@type':'ListItem', position:2, name:lang === 'mr' ? 'नेज उद्यम' : 'Nej Udyam', item:origin + '/nej-udyam' },
        { '@type':'ListItem', position:3, name:product.name[lang], item:url }
      ] }
    ]
  };
  schema['@graph'].push({
    '@type': 'LocalBusiness',
    name: entry.businessName || entry.name[lang],
    url,
    areaServed: 'Mauje Nej-Shivpuri, Hatkanangle, Kolhapur',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mauje Nej-Shivpuri, Hatkanangle',
      addressRegion: 'Kolhapur, Maharashtra',
      postalCode: '416110',
      addressCountry: 'IN',
    },
    ...(entry.mapsUrl ? { hasMap: entry.mapsUrl } : {}),
  });
  return { title, description, url, image, alt:product.name[lang], schema };
}
