export const SANITATION_DATA = [
  {
    id: 'drain',
    item: { mr: 'सांडपाणी व्यवस्था (२०११ नोंद)', en: 'Drainage System (2011 Record)', hi: 'जल निकासी व्यवस्था (२०११ अभिलेख)' },
    detail: { mr: 'उघडी गटार (सुधारणा माहिती संकलित केली जात आहे)', en: 'Open drainage (Update info being compiled)', hi: 'खुली नाली (अद्यतन जानकारी संकलित की जा रही है)' },
  },
  {
    id: 'waste',
    item: { mr: 'कचरा संकलन व स्वच्छता मोहीम', en: 'Waste Collection & Cleanliness Drive', hi: 'कचरा संग्रहण व स्वच्छता अभियान' },
    detail: { mr: 'वेळापत्रक व ठिकाणांची माहिती संकलित केली जात आहे.', en: 'Schedule and collection points are being compiled.', hi: 'समय-सारणी व संग्रहण स्थानों की जानकारी संकलित की जा रही है।' },
  },
  {
    id: 'toilets',
    item: { mr: 'सार्वजनिक स्वच्छतागृहे', en: 'Public Toilets', hi: 'सार्वजनिक शौचालय' },
    detail: { mr: 'माहिती संकलित केली जात आहे.', en: 'Information is being compiled.', hi: 'जानकारी संकलित की जा रही है।' },
  },
];

export const OTHER_PUBLIC_FACILITIES = [
  { id: 'gp-office', name: { mr: 'ग्रामपंचायत कार्यालय, नेज', en: 'Gram Panchayat Office, Nej', hi: 'ग्राम पंचायत कार्यालय, नेज' }, status: { mr: 'कार्यरत', en: 'Active', hi: 'सक्रिय' } },
  { id: 'hall', name: { mr: 'सार्वजनिक सभागृह / समाज मंदिर', en: 'Community Hall', hi: 'सामुदायिक सभागार' }, status: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' } },
  { id: 'library', name: { mr: 'सार्वजनिक वाचनालय', en: 'Public Library', hi: 'सार्वजनिक पुस्तकालय' }, status: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' } },
  { id: 'ground', name: { mr: 'क्रीडांगण व उद्यान', en: 'Playground & Park', hi: 'खेल का मैदान एवं उद्यान' }, status: { mr: 'माहिती संकलित केली जात आहे', en: 'Being compiled', hi: 'संकलित की जा रही है' } },
  { id: 'bus', name: { mr: 'बस थांबा व दळणवळण', en: 'Bus Stop & Transport', hi: 'बस स्टॉप एवं परिवहन' }, status: { mr: 'हातकणंगले-इचलकरंजी मार्ग (अंदाजे)', en: 'Hatkanangle-Ichalkaranji route', hi: 'हातकणंगले-इचलकरंजी मार्ग' } },
  { id: 'disaster', name: { mr: 'आपत्ती व्यवस्थापन निवारा व संपर्क', en: 'Disaster Management Support', hi: 'आपदा प्रबंधन सहायता' }, status: { mr: 'आपत्कालीन क्रमांक ११२ / १०८ / १०१', en: 'Emergency 112 / 108 / 101', hi: 'आपातकालीन ११२ / १०८ / १०१' } },
];

export const GEOGRAPHY_EXTRA = [
  { key: 'coords', label: { mr: 'अक्षांश व रेखांश', en: 'Coordinates', hi: 'अक्षांश व देशांतर' }, value: { mr: '१६.७९५° उ., ७४.४२८° पू.', en: '16.795° N, 74.428° E', hi: '१६.७९५° उ., ७४.४२८° पू.' } },
  { key: 'area', label: { mr: 'एकूण क्षेत्रफळ (२०११)', en: 'Total Area (2011)', hi: 'कुल क्षेत्रफल (२०११)' }, value: { mr: '९६२ हेक्टर', en: '962 Hectares', hi: '९६२ हेक्टेयर' } },
  { key: 'irrigated', label: { mr: 'सिंचनाखालील क्षेत्र (२०११)', en: 'Irrigated Area (2011)', hi: 'सिंचित क्षेत्र (२०११)' }, value: { mr: '३०१ हेक्टर', en: '301 Hectares', hi: '३०१ हेक्टेयर' } },
  { key: 'rivers', label: { mr: 'नद्या, नाले व जलस्रोत', en: 'Rivers, Streams & Water Sources', hi: 'नदियाँ, नाले एवं जल स्रोत' }, value: { mr: 'विहिरी, हातपंप व सिंचन स्रोत (सविस्तर नोंदी संकलित केल्या जात आहेत)', en: 'Wells, handpumps & irrigation sources (detailed records being compiled)', hi: 'कुएँ, हैंडपंप व सिंचाई स्रोत (विस्तृत अभिलेख संकलित किए जा रहे हैं)' } },
  { key: 'climate', label: { mr: 'उंची व पर्जन्यमान', en: 'Elevation & Average Rainfall', hi: 'ऊंचाई एवं औसत वर्षा' }, value: { mr: 'अधिकृत भू-मापन व हवामान नोंदी संकलित केल्या जात आहेत.', en: 'Official elevation & rainfall records are being compiled.', hi: 'आधिकारिक ऊंचाई व वर्षा अभिलेख संकलित किए जा रहे हैं।' } },
];
