import type { Language } from '../types';

export interface Translations {
  htmlLang: string;
  portalSubtitle: string;
  roleLabel: string;
  languageLabel: string;
  signOut: string;
  nav: {
    dashboard: string;
    operators: string;
    drivers: string;
    approvals: string;
    reports: string;
  };
  login: {
    heading: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    rememberMe: string;
    submit: string;
    demoNote: string;
    errorInvalidEmail: string;
    errorShortPassword: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    alertTitle: string;
    alertSingle: string;
    alertMultiple: (count: number) => string;
    reviewFlagsBtn: string;
    allClearTitle: string;
    allClearBody: string;
    kpiDepartures: string;
    kpiDeparturesHint: string;
    kpiFlagged: string;
    kpiFlaggedOpenHint: string;
    kpiFlaggedClearHint: string;
    kpiRevenue: string;
    kpiRevenueHint: string;
    kpiOnTime: string;
    kpiOnTimeHint: string;
    recentFlagsTitle: string;
    recentFlagsSubtitle: string;
    viewAll: string;
    colTripId: string;
    colRoute: string;
    colDriver: string;
    colPlate: string;
    colDeparted: string;
    colStatus: string;
    statusOpen: string;
    statusResolved: string;
    noFlags: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  EN: {
    htmlLang: 'en',
    portalSubtitle: 'Station Manager Portal',
    roleLabel: 'Station Manager',
    languageLabel: 'Language',
    signOut: 'Sign out',
    nav: {
      dashboard: 'Dashboard',
      operators: 'Station Operators',
      drivers: 'Drivers & Vehicles',
      approvals: 'Flagged Departures',
      reports: 'Station Reports',
    },
    login: {
      heading: 'Station Oversight Sign In',
      subtitle: 'Access your terminal dashboard, operators, and departure reviews.',
      emailLabel: 'Manager Email',
      emailPlaceholder: 'name@safar.gov.et',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      showPassword: 'Show',
      hidePassword: 'Hide',
      rememberMe: 'Keep me signed in on this device',
      submit: 'Sign In',
      demoNote: 'Demo account:',
      errorInvalidEmail: 'Enter a valid email address.',
      errorShortPassword: 'Password must be at least 6 characters.',
    },
    dashboard: {
      title: 'Station Oversight Dashboard',
      subtitle: 'Scoped analytics, operator oversight, and flagged unapproved departures',
      alertTitle: 'Action Required',
      alertSingle: '1 unapproved departure was flagged and needs post-departure review.',
      alertMultiple: (count) => `${count} unapproved departures were flagged and need post-departure review.`,
      reviewFlagsBtn: 'Review Flagged Trips',
      allClearTitle: 'All departures reviewed',
      allClearBody: 'There are no open unapproved departure flags for this station.',
      kpiDepartures: 'Departures Today',
      kpiDeparturesHint: 'Scheduled & dispatched',
      kpiFlagged: 'Open Flagged Trips',
      kpiFlaggedOpenHint: 'Needs manager review',
      kpiFlaggedClearHint: 'All flags resolved',
      kpiRevenue: 'Daily Revenue',
      kpiRevenueHint: 'Collected today',
      kpiOnTime: 'On-Time Rate',
      kpiOnTimeHint: 'Schedule adherence',
      recentFlagsTitle: 'Recent Flagged Departures',
      recentFlagsSubtitle: 'Trips flagged by the departure monitor for follow-up',
      viewAll: 'View all',
      colTripId: 'Trip ID',
      colRoute: 'Route',
      colDriver: 'Driver',
      colPlate: 'Plate No.',
      colDeparted: 'Departed',
      colStatus: 'Status',
      statusOpen: 'Needs Review',
      statusResolved: 'Resolved',
      noFlags: 'No flagged departures recorded.',
    },
  },
  AM: {
    htmlLang: 'am',
    portalSubtitle: 'የጣቢያ ሥራ አስኪያጅ ፖርታል',
    roleLabel: 'የጣቢያ ሥራ አስኪያጅ',
    languageLabel: 'ቋንቋ',
    signOut: 'ውጣ',
    nav: {
      dashboard: 'ዳሽቦርድ',
      operators: 'የጣቢያ ኦፕሬተሮች',
      drivers: 'ሹፌሮች እና ተሽከርካሪዎች',
      approvals: 'ምልክት የተደረገባቸው ጉዞዎች',
      reports: 'የጣቢያ ሪፖርቶች',
    },
    login: {
      heading: 'የጣቢያ ቁጥጥር መግቢያ',
      subtitle: 'የጣቢያዎን ዳሽቦርድ፣ ኦፕሬተሮች እና የጉዞ ግምገማዎች ይድረሱ።',
      emailLabel: 'የሥራ አስኪያጅ ኢሜይል',
      emailPlaceholder: 'name@safar.gov.et',
      passwordLabel: 'የይለፍ ቃል',
      passwordPlaceholder: 'የይለፍ ቃልዎን ያስገቡ',
      showPassword: 'አሳይ',
      hidePassword: 'ደብቅ',
      rememberMe: 'በዚህ መሣሪያ ላይ በመግቢያ ሁኔታ አቆየኝ',
      submit: 'ግባ',
      demoNote: 'የሙከራ መለያ፦',
      errorInvalidEmail: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      errorShortPassword: 'የይለፍ ቃሉ ቢያንስ 6 ቁምፊዎች መሆን አለበት።',
    },
    dashboard: {
      title: 'የጣቢያ ቁጥጥር ዳሽቦርድ',
      subtitle: 'የጣቢያ መረጃ፣ የኦፕሬተሮች ቁጥጥር እና ያልተፈቀዱ ጉዞዎች ግምገማ',
      alertTitle: 'ትኩረት ያስፈልጋል',
      alertSingle: '1 ያልተፈቀደ ጉዞ ምልክት ተደርጎበታል እና የድህረ-ጉዞ ግምገማ ያስፈልገዋል።',
      alertMultiple: (count) => `${count} ያልተፈቀዱ ጉዞዎች ምልክት ተደርጎባቸዋል እና የድህረ-ጉዞ ግምገማ ያስፈልጋቸዋል።`,
      reviewFlagsBtn: 'ምልክት ጉዞዎችን ይመልከቱ',
      allClearTitle: 'ሁሉም ጉዞዎች ተገምግመዋል',
      allClearBody: 'ለዚህ ጣቢያ ያልተፈቱ ምልክት የተደረገባቸው ጉዞዎች የሉም።',
      kpiDepartures: 'የዛሬ ጉዞዎች',
      kpiDeparturesHint: 'የታቀዱና የተላኩ',
      kpiFlagged: 'ያልተፈቱ ምልክት ጉዞዎች',
      kpiFlaggedOpenHint: 'የሥራ አስኪያጅ ግምገማ ያስፈልጋል',
      kpiFlaggedClearHint: 'ሁሉም ተፈተዋል',
      kpiRevenue: 'የዕለቱ ገቢ',
      kpiRevenueHint: 'ዛሬ የተሰበሰበ',
      kpiOnTime: 'በሰዓቱ የመድረስ መጠን',
      kpiOnTimeHint: 'የመርሃ ግብር አፈጻጸም',
      recentFlagsTitle: 'የቅርብ ጊዜ ምልክት የተደረገባቸው ጉዞዎች',
      recentFlagsSubtitle: 'ለክትትል በሲስተሙ የተመዘገቡ ጉዞዎች',
      viewAll: 'ሁሉንም ይመልከቱ',
      colTripId: 'የጉዞ መለያ',
      colRoute: 'መስመር',
      colDriver: 'ሹፌር',
      colPlate: 'ሰሌዳ ቁ.',
      colDeparted: 'የተነሳበት',
      colStatus: 'ሁኔታ',
      statusOpen: 'ግምገማ ያስፈልጋል',
      statusResolved: 'ተፈቷል',
      noFlags: 'ምልክት የተደረገበት ጉዞ የለም።',
    },
  },
  AO: {
    htmlLang: 'om',
    portalSubtitle: 'Poortaalii Bulchaa Buufataa',
    roleLabel: 'Bulchaa Buufataa',
    languageLabel: 'Afaan',
    signOut: "Ba'i",
    nav: {
      dashboard: 'Daashboordii',
      operators: 'Ooppireetaroota Buufataa',
      drivers: 'Konkolaachiftoota fi Konkolaattota',
      approvals: 'Imala Mallatteeffaman',
      reports: 'Gabaasa Buufataa',
    },
    login: {
      heading: 'Seensa To’annoo Buufataa',
      subtitle: 'Daashboordii buufata keetii, ooppireetaroota fi gamaaggama imalaa argadhu.',
      emailLabel: 'Imeelii Bulchaa',
      emailPlaceholder: 'name@safar.gov.et',
      passwordLabel: 'Jecha Darbii',
      passwordPlaceholder: 'Jecha darbii kee galchi',
      showPassword: 'Agarsiisi',
      hidePassword: 'Dhoksi',
      rememberMe: 'Meeshaa kana irratti na yaadadhu',
      submit: 'Seeni',
      demoNote: 'Akkaawuntii yaalii:',
      errorInvalidEmail: 'Imeelii sirrii ta’e galchi.',
      errorShortPassword: 'Jechi darbii yoo xiqqaate arfii 6 qabaachuu qaba.',
    },
    dashboard: {
      title: 'Daashboordii To’annoo Buufataa',
      subtitle: 'Xiinxala buufataa, to’annoo ooppireetarootaa fi imala eeyyama malee ka’an',
      alertTitle: 'Tarkaanfiin Barbaachisa',
      alertSingle: 'Imalli eeyyama malee ka’e 1 mallatteeffameera, gamaaggama barbaada.',
      alertMultiple: (count) => `Imalaaleen eeyyama malee ka’an ${count} mallatteeffamaniiru, gamaaggama barbaadu.`,
      reviewFlagsBtn: 'Imala Mallatteeffaman Ilaali',
      allClearTitle: 'Imalaaleen hundi gamaaggamamaniiru',
      allClearBody: 'Buufata kanaaf imalaaleen mallatteeffaman banaa hin jiran.',
      kpiDepartures: "Imala Har'aa",
      kpiDeparturesHint: 'Karoorfamee fi ergame',
      kpiFlagged: 'Imala Mallatteeffaman Banaa',
      kpiFlaggedOpenHint: 'Gamaaggama bulchaa barbaada',
      kpiFlaggedClearHint: 'Hundi furmaata argatan',
      kpiRevenue: 'Galii Guyyaa',
      kpiRevenueHint: "Har'a kan walitti qabame",
      kpiOnTime: "Yeroon Ga'uu",
      kpiOnTimeHint: 'Hordoffii sagantaa',
      recentFlagsTitle: 'Imala Mallatteeffaman Dhiyoo',
      recentFlagsSubtitle: 'Imalaalee hordoffiif mallatteeffaman',
      viewAll: 'Hunda ilaali',
      colTripId: 'Lakk. Imalaa',
      colRoute: 'Karaa',
      colDriver: 'Konkolaachisaa',
      colPlate: 'Lakk. Gabatee',
      colDeparted: 'Yeroo Ka’umsaa',
      colStatus: 'Haala',
      statusOpen: 'Gamaaggama Barbaada',
      statusResolved: 'Furmaata Argate',
      noFlags: 'Imalli mallatteeffame hin jiru.',
    },
  },
};

