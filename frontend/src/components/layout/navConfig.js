export const NAV_ITEMS = [
  { key: 'home', to: '/' },
  {
    key: 'aboutGroup',
    children: [
      { key: 'aboutOverview', to: '/about' },
      { key: 'history', to: '/history' },
      { key: 'census', to: '/census' },
      { key: 'map', to: '/map' },
      { key: 'pride', to: '/pride' },
      { key: 'gallery', to: '/gallery' },
    ],
  },
  {
    key: 'gpGroup',
    children: [
      { key: 'officials', to: '/gp/officials' },
      { key: 'members', to: '/gp/members' },
      { key: 'staff', to: '/gp/staff' },
      { key: 'gramSabha', to: '/gram-sabha' },
      { key: 'committees', to: '/gp/committees' },
    ],
  },
  {
    key: 'servicesGroup',
    children: [
      { key: 'certificates', to: '/services' },
      { key: 'taxes', to: '/services/tax' },
      { key: 'waterConnection', to: '/services/water-connection' },
      { key: 'forms', to: '/services/forms' },
    ],
  },
  { key: 'schemes', to: '/schemes' },
  {
    key: 'facilitiesGroup',
    children: [
      { key: 'schools', to: '/facilities/schools' },
      { key: 'health', to: '/facilities/health' },
      { key: 'waterPower', to: '/facilities/water' },
      { key: 'sanitation', to: '/facilities/sanitation' },
      { key: 'temples', to: '/facilities/temples' },
      { key: 'otherFacilities', to: '/facilities/other' },
      { key: 'farmers', to: '/farmers' },
    ],
  },
  { key: 'notices', to: '/notices' },
  { key: 'works', to: '/works' },
  { key: 'library', to: '/library' },
  { key: 'contact', to: '/contact' },
];
