import { COMMITTEES_PART_1 } from './committeesPart1';
import { COMMITTEES_PART_2 } from './committeesPart2';

export const COMMITTEES_DATA = [...COMMITTEES_PART_1, ...COMMITTEES_PART_2];

export const OFFICE_INFO = {
  hours: {
    mr: 'सोमवार ते शनिवार: सकाळी १०:०० ते सायंकाळी ५:४५ (दुसरा व चौथा शनिवार / शासकीय सुट्ट्या वगळता)',
    en: 'Monday to Saturday: 10:00 AM to 5:45 PM (Excluding 2nd/4th Saturdays & Public Holidays)',
    hi: 'सोमवार से शनिवार: प्रातः १०:०० से सायं ५:४५ बजे तक (द्वितीय/चतुर्थ शनिवार व सार्वजनिक अवकाश छोड़कर)',
  },
  emailPlaceholder: '[gpnej.official@domain — ईमेल टाका]',
  phonePlaceholder: '[क्रमांक टाका]',
  phoneNumber: '',
};
