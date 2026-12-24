export const NAV_ITEMS = [
  { key: 'home', to: '/' },
  { key: 'aboutGroup', children: [
    { key: 'aboutOverview', to: '/about' }, { key: 'history', to: '/history' },
    { key: 'census', to: '/census' }, { key: 'map', to: '/map' },
    { key: 'pride', to: '/pride' }, { key: 'gallery', to: '/gallery' },
  ] },
  { key: 'gpGroup', children: [
    { key: 'officials', to: '/gp/officials' }, { key: 'tenure', to: '/gp/tenure' },
    { key: 'members', to: '/gp/members' }, { key: 'staff', to: '/gp/staff' },
    { key: 'gramSabha', to: '/gram-sabha' }, { key: 'finance', to: '/gp/finance' }, { key: 'committees', to: '/gp/committees' }, { key: 'calendar', to: '/gp/calendar' }, { key: 'samruddhaAbhiyan', to: '/samruddha-panchayat' },
  ] },
  { key: 'servicesGroup', children: [
    { key: 'certificates', to: '/services' }, { key: 'taxes', to: '/services/tax' }, { key: 'forms', to: '/services/forms' }, { key: 'rti', to: '/services/rti' },
  ] },
  { key: 'schemes', to: '/schemes' },
  { key: 'facilitiesGroup', children: [
    { key: 'schools', to: '/facilities/schools' }, { key: 'health', to: '/facilities/health' },
    { key: 'waterPower', to: '/facilities/water' }, { key: 'sanitation', to: '/facilities/sanitation' },
    { key: 'temples', to: '/facilities/temples' }, { key: 'otherFacilities', to: '/facilities/other' },
    { key: 'farmers', to: '/farmers' }, { key: 'library', to: '/library' },
  ] },
  { key: 'notices', to: '/notices' },
  { key: 'worksGroup', children: [
    { key: 'works', to: '/works' }, { key: 'newsMedia', to: '/news-media' },
  ] },
  { key: 'nejUdyam', to: '/nej-udyam' },
  { key: 'contact', to: '/contact' },
];
