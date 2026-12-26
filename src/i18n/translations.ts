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
    statusEscalated: string;
    noFlags: string;
  };
  operators: {
    title: string;
    subtitle: string;
    addBtn: string;
    statTotal: string;
    statActive: string;
    statSuspended: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterAll: string;
    filterActive: string;
    filterSuspended: string;
    colName: string;
    colEmail: string;
    colPhone: string;
    colStatus: string;
    colActions: string;
    statusActive: string;
    statusSuspended: string;
    actionSuspend: string;
    actionReactivate: string;
    actionRemove: string;
    emptyAll: string;
    emptyFiltered: string;
    addModalTitle: string;
    addModalSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cancel: string;
    createBtn: string;
    errorNameRequired: string;
    errorEmailInvalid: string;
    errorEmailExists: string;
    errorPhoneInvalid: string;
    suspendModalTitle: string;
    suspendModalBody: (name: string) => string;
    reasonLabel: string;
    reasonPlaceholder: string;
    confirmSuspend: string;
    reactivateModalTitle: string;
    reactivateModalBody: (name: string) => string;
    confirmReactivate: string;
    removeModalTitle: string;
    removeModalBody: (name: string) => string;
    confirmRemove: string;
    close: string;
  };
  drivers: {
    title: string;
    subtitle: string;
    tabDrivers: string;
    tabVehicles: string;
    statDrivers: string;
    statVehicles: string;
    statPassed: string;
    statPending: string;
    statSuspended: string;
    searchLabel: string;
    searchDriversPlaceholder: string;
    searchVehiclesPlaceholder: string;
    filterAll: string;
    statusPassed: string;
    statusPending: string;
    statusSuspended: string;
    statusUnlinked: string;
    colDriver: string;
    colNationalId: string;
    colLicense: string;
    colPlate: string;
    colTrips: string;
    colCapability: string;
    colModel: string;
    colSeats: string;
    colAssignedDriver: string;
    colLastInspection: string;
    colActions: string;
    actionView: string;
    actionRemove: string;
    actionInspect: string;
    emptyDrivers: string;
    emptyVehicles: string;
    detailTitle: string;
    detailVehicleStatus: string;
    removeTitle: string;
    removeBody: (name: string) => string;
    confirmRemove: string;
    inspectTitle: string;
    inspectSubtitle: (plate: string) => string;
    inspectStatusLabel: string;
    inspectNotesLabel: string;
    inspectNotesPlaceholder: string;
    errorSuspendNote: string;
    cancel: string;
    save: string;
    close: string;
  };
  approvals: {
    title: string;
    subtitle: string;
    statTotal: string;
    statPending: string;
    statFlagged: string;
    statApproved: string;
    statResolved: string;
    statEscalated: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterAll: string;
    statusPending: string;
    statusFlagged: string;
    statusApproved: string;
    statusResolved: string;
    statusEscalated: string;
    colTrip: string;
    colRoute: string;
    colDriverPlate: string;
    colSchedule: string;
    colStatus: string;
    colAction: string;
    scheduledPrefix: string;
    departedPrefix: string;
    seatsLabel: (booked: number, total: number) => string;
    approvedAtLabel: (time: string) => string;
    actionApprove: string;
    actionReviewFlag: string;
    actionViewAudit: string;
    emptyAll: string;
    emptyFiltered: string;
  };
  drawer: {
    subtitleOpen: string;
    subtitleAudit: string;
    close: string;
    cancel: string;
    routeLabel: string;
    driverLabel: string;
    plateLabel: string;
    departedLabel: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    reasons: {
      sync_delay: string;
      emergency: string;
      operator_missed: string;
      unauthorized: string;
      other: string;
    };
    noteLabel: string;
    notePlaceholder: string;
    charCount: (current: number, min: number) => string;
    auditNotice: string;
    errorReasonRequired: string;
    errorNoteMin: (min: number) => string;
    btnEscalate: string;
    btnResolve: string;
    auditResolvedTitle: string;
    auditEscalatedTitle: string;
    auditMeta: (by: string, at: string) => string;
  };
  reports: {
    title: string;
    subtitle: string;
    exportCsv: string;
    exportPdf: string;
    preset7: string;
    preset14: string;
    presetAll: string;
    fromLabel: string;
    toLabel: string;
    errorDateRange: string;
    kpiDepartures: string;
    kpiDeparturesHint: (days: number) => string;
    kpiRevenue: string;
    kpiRevenueHint: string;
    kpiOccupancy: string;
    kpiOccupancyHint: string;
    kpiOnTime: string;
    kpiOnTimeHint: string;
    chartTitle: string;
    chartSubtitle: string;
    tableTitle: string;
    tableSubtitle: string;
    colDate: string;
    colDepartures: string;
    colSeatsSold: string;
    colOccupancy: string;
    colRevenue: string;
    colFlagged: string;
    colOnTime: string;
    totalLabel: string;
    emptyRange: string;
    printRange: (from: string, to: string) => string;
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
      statusEscalated: 'Escalated',
      noFlags: 'No flagged departures recorded.',
    },
    operators: {
      title: 'Station Operators',
      subtitle: 'Register, suspend, and manage counter operators assigned to this station',
      addBtn: 'Add Operator',
      statTotal: 'Total',
      statActive: 'Active',
      statSuspended: 'Suspended',
      searchLabel: 'Search operators',
      searchPlaceholder: 'Search by name, email, or phone…',
      filterAll: 'All',
      filterActive: 'Active',
      filterSuspended: 'Suspended',
      colName: 'Name',
      colEmail: 'Email',
      colPhone: 'Phone',
      colStatus: 'Status',
      colActions: 'Actions',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      actionSuspend: 'Suspend',
      actionReactivate: 'Reactivate',
      actionRemove: 'Remove',
      emptyAll: 'No operators registered for this station yet.',
      emptyFiltered: 'No operators match your search or filter.',
      addModalTitle: 'Add Station Operator',
      addModalSubtitle: 'Create a counter operator account scoped to this station.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Selamawit Girma',
      emailLabel: 'Work Email',
      emailPlaceholder: 'name.op@safar.gov.et',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+251911223344',
      cancel: 'Cancel',
      createBtn: 'Create Operator',
      errorNameRequired: 'Enter the operator’s full name (at least 2 characters).',
      errorEmailInvalid: 'Enter a valid email address.',
      errorEmailExists: 'An operator with this email already exists.',
      errorPhoneInvalid: 'Enter a valid Ethiopian phone number (e.g. +251911223344).',
      suspendModalTitle: 'Suspend Operator',
      suspendModalBody: (name) => `Suspend ${name}? They will not be able to approve departures until reactivated.`,
      reasonLabel: 'Reason (optional)',
      reasonPlaceholder: 'e.g. Pending shift audit or leave',
      confirmSuspend: 'Suspend Operator',
      reactivateModalTitle: 'Reactivate Operator',
      reactivateModalBody: (name) => `Restore counter access for ${name}?`,
      confirmReactivate: 'Reactivate Operator',
      removeModalTitle: 'Remove Operator',
      removeModalBody: (name) => `Remove ${name} from this station directory? This cannot be undone.`,
      confirmRemove: 'Remove Operator',
      close: 'Close',
    },
    drivers: {
      title: 'Drivers & Vehicles',
      subtitle: 'Searchable registry of NID-verified drivers, assigned vehicles, and capability checks',
      tabDrivers: 'Drivers',
      tabVehicles: 'Vehicles',
      statDrivers: 'Drivers',
      statVehicles: 'Vehicles',
      statPassed: 'Passed',
      statPending: 'Pending',
      statSuspended: 'Suspended',
      searchLabel: 'Search drivers and vehicles',
      searchDriversPlaceholder: 'Search by driver, NID, license, or plate…',
      searchVehiclesPlaceholder: 'Search by plate, model, or driver…',
      filterAll: 'All',
      statusPassed: 'Passed',
      statusPending: 'Pending',
      statusSuspended: 'Suspended',
      statusUnlinked: 'Unassigned',
      colDriver: 'Driver',
      colNationalId: 'National ID',
      colLicense: 'License',
      colPlate: 'Plate No.',
      colTrips: 'Trips',
      colCapability: 'Capability',
      colModel: 'Model',
      colSeats: 'Seats',
      colAssignedDriver: 'Assigned Driver',
      colLastInspection: 'Last Inspection',
      colActions: 'Actions',
      actionView: 'View',
      actionRemove: 'Remove',
      actionInspect: 'Inspect',
      emptyDrivers: 'No drivers match your search.',
      emptyVehicles: 'No vehicles match your search or filter.',
      detailTitle: 'Driver Details',
      detailVehicleStatus: 'Vehicle Capability',
      removeTitle: 'Remove Driver',
      removeBody: (name) => `Remove ${name} from this station registry? This cannot be undone.`,
      confirmRemove: 'Remove Driver',
      inspectTitle: 'Vehicle Capability Inspection',
      inspectSubtitle: (plate) => `Update roadworthiness status for ${plate}`,
      inspectStatusLabel: 'Capability Status',
      inspectNotesLabel: 'Inspection Notes',
      inspectNotesPlaceholder: 'Add inspection summary or defect details…',
      errorSuspendNote: 'Enter a reason before suspending a vehicle.',
      cancel: 'Cancel',
      save: 'Save Status',
      close: 'Close',
    },
    approvals: {
      title: 'Departures & Approvals Queue',
      subtitle: 'Approve pending departures and review flagged unapproved trips',
      statTotal: 'Total',
      statPending: 'Pending',
      statFlagged: 'Flagged',
      statApproved: 'Approved',
      statResolved: 'Resolved',
      statEscalated: 'Escalated',
      searchLabel: 'Search departures queue',
      searchPlaceholder: 'Search by trip ID, route, driver, or plate…',
      filterAll: 'All',
      statusPending: 'Pending',
      statusFlagged: 'Flagged',
      statusApproved: 'Approved',
      statusResolved: 'Resolved',
      statusEscalated: 'Escalated',
      colTrip: 'Trip ID',
      colRoute: 'Route',
      colDriverPlate: 'Driver / Plate',
      colSchedule: 'Time',
      colStatus: 'Status',
      colAction: 'Action / Note',
      scheduledPrefix: 'Sched.',
      departedPrefix: 'Dept.',
      seatsLabel: (booked, total) => `${booked}/${total} seats`,
      approvedAtLabel: (time) => `Approved at ${time}`,
      actionApprove: 'Approve',
      actionReviewFlag: 'Review Flag',
      actionViewAudit: 'View Audit',
      emptyAll: 'No departures in the queue.',
      emptyFiltered: 'No departures match your search or filter.',
    },
    drawer: {
      subtitleOpen: 'Post-departure compliance review',
      subtitleAudit: 'Immutable audit entry',
      close: 'Close',
      cancel: 'Cancel',
      routeLabel: 'Route',
      driverLabel: 'Driver',
      plateLabel: 'Plate No.',
      departedLabel: 'Departed At',
      reasonLabel: 'What happened?',
      reasonPlaceholder: 'Select an audit reason…',
      reasons: {
        sync_delay: 'System sync delay',
        emergency: 'Emergency departure',
        operator_missed: 'Operator missed check',
        unauthorized: 'Unauthorized departure',
        other: 'Other reason',
      },
      noteLabel: 'Correction / Audit Note',
      notePlaceholder: 'Describe what happened and any follow-up action taken…',
      charCount: (current, min) => `${current}/${min} min characters`,
      auditNotice: 'This entry will be permanently recorded under your account with a timestamp.',
      errorReasonRequired: 'Select what happened before submitting.',
      errorNoteMin: (min) => `Enter at least ${min} characters explaining the correction.`,
      btnEscalate: 'Escalate to Regional',
      btnResolve: 'Resolve Flag',
      auditResolvedTitle: 'Flag resolved',
      auditEscalatedTitle: 'Escalated to Regional Manager',
      auditMeta: (by, at) => `Recorded by ${by} · ${at}`,
    },
    reports: {
      title: 'Station Analytics & Reports',
      subtitle: 'Daily revenue, departures, occupancy, and exportable compliance reports',
      exportCsv: 'Export CSV',
      exportPdf: 'Export PDF',
      preset7: 'Last 7 Days',
      preset14: 'Last 14 Days',
      presetAll: 'All Records',
      fromLabel: 'From',
      toLabel: 'To',
      errorDateRange: 'Start date cannot be later than end date.',
      kpiDepartures: 'Total Departures',
      kpiDeparturesHint: (days) => `Across ${days} day(s)`,
      kpiRevenue: 'Station Revenue',
      kpiRevenueHint: 'Total ETB collected',
      kpiOccupancy: 'Avg. Occupancy',
      kpiOccupancyHint: 'Seats sold vs capacity',
      kpiOnTime: 'On-Time Rate',
      kpiOnTimeHint: 'Schedule compliance',
      chartTitle: 'Daily Revenue (ETB)',
      chartSubtitle: 'Revenue trend for the selected date range',
      tableTitle: 'Daily Breakdown',
      tableSubtitle: 'Departure volume, load factor, revenue, and flagged trips',
      colDate: 'Date',
      colDepartures: 'Departures',
      colSeatsSold: 'Seats Sold',
      colOccupancy: 'Occupancy',
      colRevenue: 'Revenue (ETB)',
      colFlagged: 'Flagged',
      colOnTime: 'On-Time',
      totalLabel: 'Total / Avg',
      emptyRange: 'No report records found for the selected date range.',
      printRange: (from, to) => `Report period: ${from} to ${to}`,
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
      statusEscalated: 'ወደ ክልል ተመርቷል',
      noFlags: 'ምልክት የተደረገበት ጉዞ የለም።',
    },
    operators: {
      title: 'የጣቢያ ኦፕሬተሮች',
      subtitle: 'ለዚህ ጣቢያ የተመደቡ የመስኮት ኦፕሬተሮችን ይመዝግቡ፣ ያግዱ እና ያስተዳድሩ',
      addBtn: 'ኦፕሬተር ጨምር',
      statTotal: 'ጠቅላላ',
      statActive: 'ንቁ',
      statSuspended: 'የታገዱ',
      searchLabel: 'ኦፕሬተሮችን ይፈልጉ',
      searchPlaceholder: 'በስም፣ በኢሜይል ወይም በስልክ ይፈልጉ…',
      filterAll: 'ሁሉም',
      filterActive: 'ንቁ',
      filterSuspended: 'የታገዱ',
      colName: 'ስም',
      colEmail: 'ኢሜይል',
      colPhone: 'ስልክ',
      colStatus: 'ሁኔታ',
      colActions: 'ተግባራት',
      statusActive: 'ንቁ',
      statusSuspended: 'ታግዷል',
      actionSuspend: 'አግድ',
      actionReactivate: 'መልሰህ አንቃ',
      actionRemove: 'አስወግድ',
      emptyAll: 'ለዚህ ጣቢያ የተመዘገበ ኦፕሬተር የለም።',
      emptyFiltered: 'ከፍለጋዎ ወይም ከማጣሪያዎ ጋር የሚዛመድ ኦፕሬተር የለም።',
      addModalTitle: 'የጣቢያ ኦፕሬተር ጨምር',
      addModalSubtitle: 'ለዚህ ጣቢያ የሚሰራ አዲስ የኦፕሬተር መለያ ይፍጠሩ።',
      nameLabel: 'ሙሉ ስም',
      namePlaceholder: 'ለምሳሌ ሰላማዊት ግርማ',
      emailLabel: 'የሥራ ኢሜይል',
      emailPlaceholder: 'name.op@safar.gov.et',
      phoneLabel: 'ስልክ ቁጥር',
      phonePlaceholder: '+251911223344',
      cancel: 'ሰርዝ',
      createBtn: 'ኦፕሬተር ፍጠር',
      errorNameRequired: 'ሙሉ ስም ያስገቡ (ቢያንስ 2 ቁምፊዎች)።',
      errorEmailInvalid: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      errorEmailExists: 'ይህ ኢሜይል አስቀድሞ ተመዝግቧል።',
      errorPhoneInvalid: 'ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (ለምሳሌ +251911223344)።',
      suspendModalTitle: 'ኦፕሬተር አግድ',
      suspendModalBody: (name) => `${name} ይታገድ? መልሶ እስኪነቃ ድረስ ጉዞዎችን ማጽደቅ አይችልም።`,
      reasonLabel: 'ምክንያት (አማራጭ)',
      reasonPlaceholder: 'ለምሳሌ የፈረቃ ግምገማ ወይም እረፍት',
      confirmSuspend: 'አግድ',
      reactivateModalTitle: 'ኦፕሬተር መልሰህ አንቃ',
      reactivateModalBody: (name) => `ለ${name} የመስኮት መዳረሻ ይመለስ?`,
      confirmReactivate: 'መልሰህ አንቃ',
      removeModalTitle: 'ኦፕሬተር አስወግድ',
      removeModalBody: (name) => `${name} ከዚህ ጣቢያ ዝርዝር ይወገድ? ይህ ድርጊት አይመለስም።`,
      confirmRemove: 'አስወግድ',
      close: 'ዝጋ',
    },
    drivers: {
      title: 'ሹፌሮች እና ተሽከርካሪዎች',
      subtitle: 'የተረጋገጡ ሹፌሮች፣ የተመደቡ ተሽከርካሪዎች እና የብቃት ምርመራ መዝገብ',
      tabDrivers: 'ሹፌሮች',
      tabVehicles: 'ተሽከርካሪዎች',
      statDrivers: 'ሹፌሮች',
      statVehicles: 'ተሽከርካሪዎች',
      statPassed: 'ብቁ',
      statPending: 'በመጠባበቅ ላይ',
      statSuspended: 'የታገዱ',
      searchLabel: 'ሹፌሮችን እና ተሽከርካሪዎችን ይፈልጉ',
      searchDriversPlaceholder: 'በስም፣ በብሔራዊ መታወቂያ፣ በፈቃድ ወይም በሰሌዳ ይፈልጉ…',
      searchVehiclesPlaceholder: 'በሰሌዳ፣ በሞዴል ወይም በሹፌር ይፈልጉ…',
      filterAll: 'ሁሉም',
      statusPassed: 'ብቁ',
      statusPending: 'በመጠባበቅ ላይ',
      statusSuspended: 'ታግዷል',
      statusUnlinked: 'ያልተመደበ',
      colDriver: 'ሹፌር',
      colNationalId: 'ብሔራዊ መታወቂያ',
      colLicense: 'መንጃ ፈቃድ',
      colPlate: 'ሰሌዳ ቁ.',
      colTrips: 'ጉዞዎች',
      colCapability: 'የብቃት ሁኔታ',
      colModel: 'ሞዴል',
      colSeats: 'መቀመጫዎች',
      colAssignedDriver: 'የተመደበ ሹፌር',
      colLastInspection: 'የመጨረሻ ምርመራ',
      colActions: 'ተግባራት',
      actionView: 'ይመልከቱ',
      actionRemove: 'አስወግድ',
      actionInspect: 'መርምር',
      emptyDrivers: 'ከፍለጋዎ ጋር የሚዛመድ ሹፌር የለም።',
      emptyVehicles: 'ከፍለጋዎ ወይም ከማጣሪያዎ ጋር የሚዛመድ ተሽከርካሪ የለም።',
      detailTitle: 'የሹፌር ዝርዝር',
      detailVehicleStatus: 'የተሽከርካሪ ብቃት',
      removeTitle: 'ሹፌር አስወግድ',
      removeBody: (name) => `${name} ከዚህ ጣቢያ መዝገብ ይወገድ? ይህ ድርጊት አይመለስም።`,
      confirmRemove: 'አስወግድ',
      inspectTitle: 'የተሽከርካሪ ብቃት ምርመራ',
      inspectSubtitle: (plate) => `ለ${plate} የብቃት ሁኔታን ያዘምኑ`,
      inspectStatusLabel: 'የብቃት ሁኔታ',
      inspectNotesLabel: 'የምርመራ ማስታወሻ',
      inspectNotesPlaceholder: 'የምርመራ ማጠቃለያ ወይም የችግር ዝርዝር ያስገቡ…',
      errorSuspendNote: 'ተሽከርካሪውን ከማገድዎ በፊት ምክንያት ያስገቡ።',
      cancel: 'ሰርዝ',
      save: 'ሁኔታ አስቀምጥ',
      close: 'ዝጋ',
    },
    approvals: {
      title: 'የጉዞዎች እና የፈቃድ ወረፋ',
      subtitle: 'በመጠባበቅ ላይ ያሉ ጉዞዎችን ያጽድቁ እና ያልተፈቀዱ ምልክት ጉዞዎችን ይገምግሙ',
      statTotal: 'ጠቅላላ',
      statPending: 'በመጠባበቅ ላይ',
      statFlagged: 'ምልክት የተደረገባቸው',
      statApproved: 'የጸደቁ',
      statResolved: 'የተፈቱ',
      statEscalated: 'ወደ ክልል የተመሩ',
      searchLabel: 'የጉዞ ወረፋ ይፈልጉ',
      searchPlaceholder: 'በጉዞ መለያ፣ በመስመር፣ በሹፌር ወይም በሰሌዳ ይፈልጉ…',
      filterAll: 'ሁሉም',
      statusPending: 'በመጠባበቅ ላይ',
      statusFlagged: 'ምልክት የተደረገበት',
      statusApproved: 'ጸድቋል',
      statusResolved: 'ተፈቷል',
      statusEscalated: 'ወደ ክልል ተመርቷል',
      colTrip: 'የጉዞ መለያ',
      colRoute: 'መስመር',
      colDriverPlate: 'ሹፌር / ሰሌዳ',
      colSchedule: 'ሰዓት',
      colStatus: 'ሁኔታ',
      colAction: 'ተግባር / ማስታወሻ',
      scheduledPrefix: 'የታቀደ',
      departedPrefix: 'የተነሳ',
      seatsLabel: (booked, total) => `${booked}/${total} መቀመጫዎች`,
      approvedAtLabel: (time) => `በ${time} ጸድቋል`,
      actionApprove: 'አጽድቅ',
      actionReviewFlag: 'ምልክቱን ገምግም',
      actionViewAudit: 'ኦዲት ይመልከቱ',
      emptyAll: 'በወረፋው ውስጥ ምንም ጉዞ የለም።',
      emptyFiltered: 'ከፍለጋዎ ወይም ከማጣሪያዎ ጋር የሚዛመድ ጉዞ የለም።',
    },
    drawer: {
      subtitleOpen: 'የድህረ-ጉዞ ግምገማ',
      subtitleAudit: 'የማይቀየር የኦዲት መዝገብ',
      close: 'ዝጋ',
      cancel: 'ሰርዝ',
      routeLabel: 'መስመር',
      driverLabel: 'ሹፌር',
      plateLabel: 'ሰሌዳ ቁ.',
      departedLabel: 'የተነሳበት ሰዓት',
      reasonLabel: 'ምን ተፈጠረ?',
      reasonPlaceholder: 'የኦዲት ምክንያት ይምረጡ…',
      reasons: {
        sync_delay: 'የሲስተም መዘግየት',
        emergency: 'አስቸኳይ ጉዞ',
        operator_missed: 'ኦፕሬተር ማረጋገጫ ዘንግቷል',
        unauthorized: 'ያልተፈቀደ ጉዞ',
        other: 'ሌላ ምክንያት',
      },
      noteLabel: 'የእርምት / የኦዲት ማስታወሻ',
      notePlaceholder: 'የተፈጠረውን እና የተወሰደውን እርምጃ ያብራሩ…',
      charCount: (current, min) => `${current}/${min} ዝቅተኛ ቁምፊዎች`,
      auditNotice: 'ይህ መዝገብ በእርስዎ ስምና ሰዓት በቋሚነት ይመዘገባል።',
      errorReasonRequired: 'ከማስገባትዎ በፊት ምን እንደተፈጠረ ይምረጡ።',
      errorNoteMin: (min) => `እባክዎ ቢያንስ ${min} ቁምፊዎች ማብራሪያ ያስገቡ።`,
      btnEscalate: 'ወደ ክልል አስተላልፍ',
      btnResolve: 'ምልክቱን ፍታ',
      auditResolvedTitle: 'ምልክቱ ተፈቷል',
      auditEscalatedTitle: 'ወደ ክልል ሥራ አስኪያጅ ተመርቷል',
      auditMeta: (by, at) => `በ${by} ተመዝግቧል · ${at}`,
    },
    reports: {
      title: 'የጣቢያ ትንታኔ እና ሪፖርቶች',
      subtitle: 'የዕለት ገቢ፣ ጉዞዎች፣ የመቀመጫ አጠቃቀም እና የሚወርዱ ሪፖርቶች',
      exportCsv: 'CSV አውርድ',
      exportPdf: 'PDF አውርድ',
      preset7: 'ያለፉት 7 ቀናት',
      preset14: 'ያለፉት 14 ቀናት',
      presetAll: 'ሁሉም መዝገቦች',
      fromLabel: 'ከ',
      toLabel: 'እስከ',
      errorDateRange: 'የመጀመሪያ ቀን ከመጨረሻ ቀን ሊበልጥ አይችልም።',
      kpiDepartures: 'ጠቅላላ ጉዞዎች',
      kpiDeparturesHint: (days) => `በ${days} ቀናት ውስጥ`,
      kpiRevenue: 'የጣቢያ ገቢ',
      kpiRevenueHint: 'ጠቅላላ የተሰበሰበ ብር',
      kpiOccupancy: 'አማካይ መሙላት',
      kpiOccupancyHint: 'የተሸጡ መቀመጫዎች',
      kpiOnTime: 'በሰዓቱ የመድረስ መጠን',
      kpiOnTimeHint: 'የመርሃ ግብር አፈጻጸም',
      chartTitle: 'የዕለት ገቢ (ብር)',
      chartSubtitle: 'ለተመረጠው ጊዜ የገቢ አዝማሚያ',
      tableTitle: 'የዕለት ዝርዝር',
      tableSubtitle: 'ጉዞዎች፣ የመቀመጫ አጠቃቀም፣ ገቢ እና ምልክት የተደረገባቸው ጉዞዎች',
      colDate: 'ቀን',
      colDepartures: 'ጉዞዎች',
      colSeatsSold: 'የተሸጡ መቀመጫዎች',
      colOccupancy: 'መሙላት',
      colRevenue: 'ገቢ (ብር)',
      colFlagged: 'ምልክት የተደረገበት',
      colOnTime: 'በሰዓቱ',
      totalLabel: 'ጠቅላላ / አማካይ',
      emptyRange: 'ለተመረጠው ቀን ክልል ምንም ሪፖርት አልተገኘም።',
      printRange: (from, to) => `የሪፖርት ጊዜ፦ ከ${from} እስከ ${to}`,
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
      statusEscalated: 'Naannootti Ergame',
      noFlags: 'Imalli mallatteeffame hin jiru.',
    },
    operators: {
      title: 'Ooppireetaroota Buufataa',
      subtitle: 'Ooppireetaroota buufata kanaaf ramadaman galmeessi, dhorki fi bulchi',
      addBtn: 'Ooppireetara Dabali',
      statTotal: 'Waliigala',
      statActive: 'Hojii Irra',
      statSuspended: 'Dhorkaman',
      searchLabel: 'Ooppireetaroota barbaadi',
      searchPlaceholder: 'Maqaa, imeelii ykn bilbilaan barbaadi…',
      filterAll: 'Hunda',
      filterActive: 'Hojii Irra',
      filterSuspended: 'Dhorkaman',
      colName: 'Maqaa',
      colEmail: 'Imeelii',
      colPhone: 'Bilbila',
      colStatus: 'Haala',
      colActions: 'Tarkaanfii',
      statusActive: 'Hojii Irra',
      statusSuspended: 'Dhorkameera',
      actionSuspend: 'Dhorki',
      actionReactivate: 'Deebisi',
      actionRemove: 'Haqi',
      emptyAll: 'Buufata kanaaf ooppireetarri galmaa’e hin jiru.',
      emptyFiltered: 'Barbaacha ykn calallii kee waliin kan walsimu hin jiru.',
      addModalTitle: 'Ooppireetara Buufataa Dabali',
      addModalSubtitle: 'Akkaawuntii ooppireetaraa buufata kanaaf uumi.',
      nameLabel: 'Maqaa Guutuu',
      namePlaceholder: 'fkn. Salaamaawit Girmaa',
      emailLabel: 'Imeelii Hojii',
      emailPlaceholder: 'name.op@safar.gov.et',
      phoneLabel: 'Lakkoofsa Bilbilaa',
      phonePlaceholder: '+251911223344',
      cancel: 'Haqi',
      createBtn: 'Ooppireetara Uumi',
      errorNameRequired: 'Maqaa guutuu galchi (yoo xiqqaate arfii 2).',
      errorEmailInvalid: 'Imeelii sirrii ta’e galchi.',
      errorEmailExists: 'Imeeliin kun duraan galmaa’eera.',
      errorPhoneInvalid: 'Lakkoofsa bilbilaa Itoophiyaa sirrii galchi (fkn. +251911223344).',
      suspendModalTitle: 'Ooppireetara Dhorki',
      suspendModalBody: (name) => `${name} haa dhorkamuu? Hanga deebifamutti imala mirkaneessuu hin danda’u.`,
      reasonLabel: 'Sababa (filannoo)',
      reasonPlaceholder: 'fkn. Gamaaggama dabaree ykn boqonnaa',
      confirmSuspend: 'Dhorki',
      reactivateModalTitle: 'Ooppireetara Deebisi',
      reactivateModalBody: (name) => `Hayyama hojii ${name} haa deebi’uu?`,
      confirmReactivate: 'Deebisi',
      removeModalTitle: 'Ooppireetara Haqi',
      removeModalBody: (name) => `${name} tarree buufata kanaa irraa haqamu? Gochi kun deebi’uu hin danda’u.`,
      confirmRemove: 'Haqi',
      close: 'Cufi',
    },
    drivers: {
      title: 'Konkolaachiftoota fi Konkolaattota',
      subtitle: 'Galmee konkolaachiftoota NID mirkanaa’an, konkolaattota fi sakatta’iinsa gahumsaa',
      tabDrivers: 'Konkolaachiftoota',
      tabVehicles: 'Konkolaattota',
      statDrivers: 'Konkolaachiftoota',
      statVehicles: 'Konkolaattota',
      statPassed: 'Darbeera',
      statPending: 'Eeggachaa Jira',
      statSuspended: 'Dhorkaman',
      searchLabel: 'Konkolaachiftoota fi konkolaattota barbaadi',
      searchDriversPlaceholder: 'Maqaa, NID, hayyama ykn gabateen barbaadi…',
      searchVehiclesPlaceholder: 'Gabatee, moodeela ykn konkolaachisaan barbaadi…',
      filterAll: 'Hunda',
      statusPassed: 'Darbeera',
      statusPending: 'Eeggachaa Jira',
      statusSuspended: 'Dhorkameera',
      statusUnlinked: 'Hin ramadamne',
      colDriver: 'Konkolaachisaa',
      colNationalId: 'Waraqaa Eenyummaa',
      colLicense: 'Hayyama',
      colPlate: 'Lakk. Gabatee',
      colTrips: 'Imala',
      colCapability: 'Gahumsa',
      colModel: 'Moodeela',
      colSeats: 'Teessoo',
      colAssignedDriver: 'Konkolaachisaa Ramadame',
      colLastInspection: 'Sakatta’iinsa Dhumaa',
      colActions: 'Tarkaanfii',
      actionView: 'Ilaali',
      actionRemove: 'Haqi',
      actionInspect: 'Sakatta’i',
      emptyDrivers: 'Konkolaachisaan barbaacha kee waliin walsimu hin jiru.',
      emptyVehicles: 'Konkolaataan barbaacha ykn calallii kee waliin walsimu hin jiru.',
      detailTitle: 'Odeeffannoo Konkolaachisaa',
      detailVehicleStatus: 'Gahumsa Konkolaataa',
      removeTitle: 'Konkolaachisaa Haqi',
      removeBody: (name) => `${name} galmee buufata kanaa irraa haqamu? Gochi kun deebi’uu hin danda’u.`,
      confirmRemove: 'Haqi',
      inspectTitle: 'Sakatta’iinsa Gahumsa Konkolaataa',
      inspectSubtitle: (plate) => `Haala gahumsa ${plate} haaromsi`,
      inspectStatusLabel: 'Haala Gahumsaa',
      inspectNotesLabel: 'Yaadannoo Sakatta’iinsaa',
      inspectNotesPlaceholder: 'Cuunfaa sakatta’iinsaa ykn rakkoo galchi…',
      errorSuspendNote: 'Konkolaataa dhorkuu dura sababa galchi.',
      cancel: 'Haqi',
      save: 'Haala Olkaa’i',
      close: 'Cufi',
    },
    approvals: {
      title: 'Tarree Imalaa fi Mirkaneessa',
      subtitle: 'Imala eeggachaa jiran mirkaneessi, kan eeyyama malee ka’an gamaaggami',
      statTotal: 'Waliigala',
      statPending: 'Eeggachaa Jira',
      statFlagged: 'Mallatteeffaman',
      statApproved: 'Mirkanaa’an',
      statResolved: 'Furmaata Argatan',
      statEscalated: 'Naannootti Ergaman',
      searchLabel: 'Tarree imalaa barbaadi',
      searchPlaceholder: 'Lakk. imalaa, karaa, konkolaachisaa ykn gabateen barbaadi…',
      filterAll: 'Hunda',
      statusPending: 'Eeggachaa Jira',
      statusFlagged: 'Mallatteeffame',
      statusApproved: 'Mirkanaa’e',
      statusResolved: 'Furmaata Argate',
      statusEscalated: 'Naannootti Ergame',
      colTrip: 'Lakk. Imalaa',
      colRoute: 'Karaa',
      colDriverPlate: 'Konkolaachisaa / Gabatee',
      colSchedule: 'Yeroo',
      colStatus: 'Haala',
      colAction: 'Tarkaanfii / Yaadannoo',
      scheduledPrefix: 'Karoora',
      departedPrefix: 'Ka’umsa',
      seatsLabel: (booked, total) => `Teessoo ${booked}/${total}`,
      approvedAtLabel: (time) => `Sa’aatii ${time} mirkanaa’e`,
      actionApprove: 'Mirkaneessi',
      actionReviewFlag: 'Gamaaggami',
      actionViewAudit: 'Odiitii Ilaali',
      emptyAll: 'Tarree keessa imalli hin jiru.',
      emptyFiltered: 'Barbaacha ykn calallii kee waliin kan walsimu hin jiru.',
    },
    drawer: {
      subtitleOpen: 'Gamaaggama imala boodaa',
      subtitleAudit: 'Galmee odiitii hin jijjiiramne',
      close: 'Cufi',
      cancel: 'Haqi',
      routeLabel: 'Karaa',
      driverLabel: 'Konkolaachisaa',
      plateLabel: 'Lakk. Gabatee',
      departedLabel: 'Yeroo Ka’umsaa',
      reasonLabel: 'Maaltu uumame?',
      reasonPlaceholder: 'Sababa odiitii filadhu…',
      reasons: {
        sync_delay: 'Turuu sirnaa',
        emergency: 'Imala ariifachiisaa',
        operator_missed: 'Ooppireetarri sakatta’uu irraanfate',
        unauthorized: 'Imala eeyyama malee',
        other: 'Sababa biraa',
      },
      noteLabel: 'Yaadannoo Sirreeffamaa / Odiitii',
      notePlaceholder: 'Waan uumamee fi tarkaanfii fudhatame ibsi…',
      charCount: (current, min) => `Arfii ${current}/${min} (xiqqaate)`,
      auditNotice: 'Galmeen kun maqaa keetii fi sa’aatii waliin dhaabbiidhaan galmaa’a.',
      errorReasonRequired: 'Erguu dura maaltu akka uumame filadhu.',
      errorNoteMin: (min) => `Yoo xiqqaate arfii ${min} ibsa galchi.`,
      btnEscalate: 'Bulchaa Naannootti Ergi',
      btnResolve: 'Furi',
      auditResolvedTitle: 'Furmaata argateera',
      auditEscalatedTitle: 'Bulchaa Naannootti ergameera',
      auditMeta: (by, at) => `${by} tiin galmaa’e · ${at}`,
    },
    reports: {
      title: 'Xiinxala fi Gabaasa Buufataa',
      subtitle: 'Galii guyyaa, imala, itti fayyadama teessoo fi gabaasa ergaman',
      exportCsv: 'CSV Buusi',
      exportPdf: 'PDF Buusi',
      preset7: 'Guyyoota 7 Darban',
      preset14: 'Guyyoota 14 Darban',
      presetAll: 'Galmee Hunda',
      fromLabel: 'Irraa',
      toLabel: 'Hanga',
      errorDateRange: 'Guyyaan jalqabaa guyyaa xumuraa caaluu hin danda’u.',
      kpiDepartures: 'Imala Waliigalaa',
      kpiDeparturesHint: (days) => `Guyyoota ${days} keessatti`,
      kpiRevenue: 'Galii Buufataa',
      kpiRevenueHint: 'ETB walitti qabame',
      kpiOccupancy: 'Giddugaleessa Guutinsa',
      kpiOccupancyHint: 'Teessoo gurguraman',
      kpiOnTime: "Yeroon Ga'uu",
      kpiOnTimeHint: 'Hordoffii sagantaa',
      chartTitle: 'Galii Guyyaa (ETB)',
      chartSubtitle: 'Haala galii yeroo filatameef',
      tableTitle: 'Ibsa Guyyaa',
      tableSubtitle: 'Imala, guutinsa teessoo, galii fi imala mallatteeffaman',
      colDate: 'Guyyaa',
      colDepartures: 'Imala',
      colSeatsSold: 'Teessoo Gurguraman',
      colOccupancy: 'Guutinsa',
      colRevenue: 'Galii (ETB)',
      colFlagged: 'Mallatteeffame',
      colOnTime: 'Yeroon',
      totalLabel: 'Waliigala / Giddugaleessa',
      emptyRange: 'Yeroo filatameef gabaasni hin argamne.',
      printRange: (from, to) => `Yeroo gabaasaa: ${from} hanga ${to}`,
    },
  },
};

