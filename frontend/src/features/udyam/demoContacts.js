// Fictional NANP numbers reserved for examples. They cannot receive inquiries.
export function demoContacts(entry) {
  if (!/^d[1-6]$/.test(entry.id)) return entry;
  const number = '+1202555010' + entry.id.slice(1);
  return {
    ...entry,
    phone:entry.phone || number,
    whatsapp:entry.whatsapp || number,
    mapsUrl:entry.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Nej Shivpuri, Hatkanangle, Kolhapur'),
    social:entry.social || {
      instagram:'https://www.instagram.com/',
      facebook:'https://www.facebook.com/',
      website:'https://grampanchayatnej.in/nej-udyam'
    }
  };
}
