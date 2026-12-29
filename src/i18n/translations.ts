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
    vehicles: string;
    users: string;
    tariffs: string;
    departures: string;
    approvals: string;
    reports: string;
    audit: string;
  };
  profile: {
    title: string;
    subtitle: string;
    currentPasswordLabel: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    saveBtn: string;
    cancel: string;
    close: string;
    errorMismatch: string;
    errorShort: string;
    errorFailed: string;
    toastSaved: string;
  };
  users: {
    title: string;
    subtitle: string;
    tabOperators: (count: number) => string;
    tabDrivers: (count: number) => string;
    actionEdit: string;
    editOperatorTitle: string;
    editSaveBtn: string;
    initialPasswordLabel: string;
    initialPasswordPlaceholder: string;
    actionResetPassword: string;
    resetPasswordTitle: (name: string) => string;
    resetPasswordLabel: string;
    resetPasswordPlaceholder: string;
    resetPasswordBtn: string;
    errorShortPassword: string;
    toastOperatorUpdated: string;
    toastPasswordReset: string;
    toastOperatorRemoved: string;
    toastDriverCreated: string;
    toastDriverUpdated: string;
    toastPinReset: string;
    driverSectionTitle: string;
    addDriverBtn: string;
    addDriverTitle: string;
    addDriverSubtitle: string;
    statActive: string;
    statSuspended: string;
    statExpired: string;
    filterAll: string;
    searchDriversPlaceholder: string;
    plateLabel: string;
    licenseNoLabel: string;
    licenseExpiryLabel: string;
    permitExpiryLabel: string;
    seatCapacityLabel: string;
    initialPinLabel: string;
    initialPinPlaceholder: string;
    createDriverBtn: string;
    actionSuspendDriver: string;
    actionReactivateDriver: string;
    actionResetPin: string;
    resetPinTitle: (name: string) => string;
    resetPinLabel: string;
    resetPinBtn: string;
    errorPinInvalid: string;
    errorRequiredField: string;
    errorSeatsInvalid: string;
    suspendDriverTitle: (name: string) => string;
    reactivateDriverTitle: (name: string) => string;
    suspendDriverBody: string;
    reactivateDriverBody: string;
    colStatus: string;
    statusActive: string;
    statusSuspended: string;
    statusExpired: string;
  };
  tariffs: {
    title: string;
    subtitle: string;
    tableTitle: string;
    colRoute: string;
    colStops: string;
    colFare: string;
    colUpdated: string;
    colUpdatedBy: string;
    colStatus: string;
    statusActive: string;
    statusInactive: string;
    actionEdit: string;
    actionDisable: string;
    actionEnable: string;
    toastToggled: string;
    addBtn: string;
    addModalTitle: string;
    addModalSubtitle: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    stopsLabel: string;
    stopsPlaceholder: string;
    createBtn: string;
    toastCreated: string;
    errorDestinationRequired: string;
    errorInvalidStops: string;
    empty: string;
    modalTitle: string;
    modalSubtitle: (route: string) => string;
    fareLabel: string;
    farePlaceholder: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    cancel: string;
    save: string;
    close: string;
    errorInvalidFare: string;
    errorSaveFailed: string;
    toastSaved: string;
  };
  tripStatus: {
    boarding: string;
    approved: string;
    pending: string;
    departed: string;
    flagged: string;
    corrected: string;
    escalated: string;
  };
  licenseStatus: {
    valid: string;
    expired: string;
    suspended: string;
  };
  departures: {
    title: string;
    subtitle: string;
    dateLabel: string;
    statusLabel: string;
    allStatuses: string;
    tableTitle: string;
    colTime: string;
    colPlate: string;
    colRoute: string;
    colSeats: string;
    colApproval: string;
    colStatus: string;
    emptyFiltered: string;
  };
  audit: {
    title: string;
    subtitle: string;
    tableTitle: string;
    colTime: string;
    colActor: string;
    colAction: string;
    colRecord: string;
    empty: string;
    searchLabel: string;
    searchPlaceholder: string;
    actionFilterLabel: string;
    allActions: string;
    exportCsv: string;
    actorStationManager: string;
    actions: Record<string, string>;
  };
  errorState: {
    title: string;
    subtitle: string;
    cardTitle: string;
    cardText: string;
    retry: string;
  };
  login: {
    brandTagline: string;
    brandMeta: string;
    heading: string;
    subtitle: string;
    emailOrPhoneLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    rememberMe: string;
    submit: string;
    demoNote: string;
    demoPasswordLabel: string;
    errorInvalidEmail: string;
    errorInvalidIdentifier: string;
    errorPasswordRequired: string;
    errorShortPassword: string;
    errorFailed: string;
    heroLine1: string;
    heroLine2: string;
    heroSub: string;
    welcomeBack: string;
    welcomeSubtitle: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    alertTitle: string;
    alertSingle: string;
    alertSinglePlate: (plate: string, time: string) => string;
    alertMultiple: (count: number) => string;
    reviewFlagsBtn: string;
    allClearTitle: string;
    allClearBody: string;
    kpiDepartures: string;
    kpiDeparturesHint: string;
    kpiDeparturesQueueHint: (count: number) => string;
    kpiPendingApproval: string;
    kpiPendingApprovalHint: string;
    kpiSeatsSold: string;
    kpiSeatsSoldHint: string;
    kpiFlagged: string;
    kpiFlaggedOpenHint: string;
    kpiFlaggedClearHint: string;
    kpiRevenue: string;
    kpiRevenueHint: string;
    kpiOnTime: string;
    kpiOnTimeHint: string;
    recentDeparturesTitle: string;
    emptyDepartures: string;
    operatorsOnDutyTitle: string;
    emptyOperators: string;
    colTime: string;
    colSeats: string;
    colApproval: string;
    colOperator: string;
    colPhone: string;
    colEmail: string;
    actionView: string;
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
    statusLocked: string;
    preferredLangLabel: string;
    createAccountBtn: string;
    suspensionReasonLabel: string;
    suspendConfirmTitle: (name: string) => string;
    reactivateConfirmTitle: (name: string) => string;
    suspendConfirmBody: string;
    reactivateConfirmBody: string;
    errorCreateFailed: string;
    errorUpdateFailed: string;
    actionSuspend: string;
    actionSuspendOperator: string;
    actionReactivate: string;
    actionReactivateOperator: string;
    actionRemove: string;
    actionView: string;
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
    tabDriversCount: (count: number) => string;
    tabVehicles: string;
    tabVehiclesCount: (count: number) => string;
    registeredDriversTitle: string;
    stationVehiclesTitle: string;
    statDrivers: string;
    statVehicles: string;
    statPassed: string;
    statPending: string;
    statSuspended: string;
    searchLabel: string;
    searchShortLabel: string;
    searchShortPlaceholder: string;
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
    colLicenseStatus: string;
    colLicenseExpiry: string;
    colVehicle: string;
    seatsCountLabel: (count: number | string) => string;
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
    actionInspectVehicle: string;
    errorSaveFailed: string;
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
    actionManage: string;
    actionView: string;
    flagsTitle: string;
    subtitleEmpty: string;
    subtitleHasFlags: string;
    emptyTitle: string;
    emptyText: string;
    colDate: string;
    colDriver: string;
    colPlate: string;
    toastSaved: string;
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
    approvalCodeLabel: string;
    approvalNone: string;
    flagReasonLabel: string;
    btnSaveCorrection: string;
    btnEscalateShort: string;
    errorSaveFailed: string;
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
    onlyStationSuffix: (station: string) => string;
    reportTypeLabel: string;
    reportTypes: {
      departures: string;
      revenue: string;
      compliance: string;
    };
    kpiFlagged: string;
    errorLoadFailed: string;
    errorExportCsv: string;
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
      operators: 'Operators',
      drivers: 'Drivers & vehicles',
      vehicles: 'Vehicles',
      users: 'User management',
      tariffs: 'Tariffs',
      departures: 'Departures',
      approvals: 'Flagged departures',
      reports: 'Reports',
      audit: 'Audit trail',
    },
    profile: {
      title: 'Change password',
      subtitle: 'Update the password for your station manager account.',
      currentPasswordLabel: 'Current password',
      newPasswordLabel: 'New password',
      confirmPasswordLabel: 'Confirm new password',
      saveBtn: 'Update password',
      cancel: 'Cancel',
      close: 'Close',
      errorMismatch: 'New passwords do not match.',
      errorShort: 'New password must be at least 6 characters.',
      errorFailed: 'Failed to update password.',
      toastSaved: 'Password updated successfully',
    },
    users: {
      title: 'Station user management',
      subtitle: 'Manage station operators and drivers assigned to this terminal.',
      tabOperators: (count) => `Operators (${count})`,
      tabDrivers: (count) => `Drivers (${count})`,
      actionEdit: 'Edit',
      editOperatorTitle: 'Edit operator',
      editSaveBtn: 'Save changes',
      initialPasswordLabel: 'Initial password (optional)',
      initialPasswordPlaceholder: 'Leave blank for default password',
      actionResetPassword: 'Reset password',
      resetPasswordTitle: (name) => `Reset password for ${name}`,
      resetPasswordLabel: 'New password',
      resetPasswordPlaceholder: 'At least 6 characters',
      resetPasswordBtn: 'Reset password',
      errorShortPassword: 'Password must be at least 6 characters.',
      toastOperatorUpdated: 'Operator details updated',
      toastPasswordReset: 'Operator password reset',
      toastOperatorRemoved: 'Operator removed from station',
      toastDriverCreated: 'Driver registered and recorded in audit trail',
      toastDriverUpdated: 'Driver account status updated',
      toastPinReset: 'Driver PIN reset',
      driverSectionTitle: 'Station driver accounts',
      addDriverBtn: 'Register driver',
      addDriverTitle: 'Register station driver',
      addDriverSubtitle: 'Add a driver account and vehicle scoped to this station.',
      statActive: 'Active',
      statSuspended: 'Suspended',
      statExpired: 'License expired',
      filterAll: 'All',
      searchDriversPlaceholder: 'Search by name, phone, NID, license, or plate…',
      plateLabel: 'Plate number',
      licenseNoLabel: 'License number',
      licenseExpiryLabel: 'License expiry',
      permitExpiryLabel: 'Route permit expiry',
      seatCapacityLabel: 'Seat capacity',
      initialPinLabel: 'Initial 6-digit PIN (optional)',
      initialPinPlaceholder: 'Defaults to 123456',
      createDriverBtn: 'Register driver',
      actionSuspendDriver: 'Suspend driver',
      actionReactivateDriver: 'Reactivate driver',
      actionResetPin: 'Reset PIN',
      resetPinTitle: (name) => `Reset PIN for ${name}`,
      resetPinLabel: 'New 6-digit PIN',
      resetPinBtn: 'Save new PIN',
      errorPinInvalid: 'PIN must be exactly 6 digits.',
      errorRequiredField: 'This field is required.',
      errorSeatsInvalid: 'Seat capacity must be between 4 and 80.',
      suspendDriverTitle: (name) => `Suspend ${name}?`,
      reactivateDriverTitle: (name) => `Reactivate ${name}?`,
      suspendDriverBody: 'This driver will not be able to announce or depart trips until reactivated.',
      reactivateDriverBody: 'Restore active status for this driver account?',
      colStatus: 'Status',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      statusExpired: 'Expired',
    },
    tariffs: {
      title: 'Route tariffs',
      subtitle: 'Assign official per-seat fares (ETB) for routes departing from this station.',
      tableTitle: 'Station routes',
      colRoute: 'Route',
      colStops: 'Stops',
      colFare: 'Official fare',
      colUpdated: 'Last updated',
      colUpdatedBy: 'Updated by',
      colStatus: 'Status',
      statusActive: 'Active',
      statusInactive: 'Disabled',
      actionEdit: 'Edit tariff',
      actionDisable: 'Disable',
      actionEnable: 'Enable',
      toastToggled: 'Tariff status updated',
      addBtn: 'Add tariff',
      addModalTitle: 'Add route tariff',
      addModalSubtitle: 'Create a new route departing from this station and assign its official fare.',
      destinationLabel: 'Destination city',
      destinationPlaceholder: 'e.g. Dire Dawa',
      stopsLabel: 'Stops',
      stopsPlaceholder: '0',
      createBtn: 'Create tariff',
      toastCreated: 'New tariff added and recorded in audit trail',
      errorDestinationRequired: 'Enter a destination city (at least 2 characters).',
      errorInvalidStops: 'Enter a whole number of stops between 0 and 50.',
      empty: 'No routes assigned to this station yet.',
      modalTitle: 'Update route tariff',
      modalSubtitle: (route) => `${route} · Official fare in ETB`,
      fareLabel: 'Fare per seat (ETB)',
      farePlaceholder: 'e.g. 650',
      reasonLabel: 'Reason (optional)',
      reasonPlaceholder: 'e.g. Updated seasonal tariff schedule',
      cancel: 'Cancel',
      save: 'Save tariff',
      close: 'Close',
      errorInvalidFare: 'Enter a valid fare between 1 and 10,000 ETB.',
      errorSaveFailed: 'Failed to update tariff.',
      toastSaved: 'Tariff updated and recorded in audit trail',
    },
    tripStatus: {
      boarding: 'Boarding',
      approved: 'Approved',
      pending: 'Pending',
      departed: 'Departed',
      flagged: 'Flagged',
      corrected: 'Corrected',
      escalated: 'Escalated',
    },
    licenseStatus: {
      valid: 'Valid',
      expired: 'Expired',
      suspended: 'Suspended',
    },
    departures: {
      title: 'Departures',
      subtitle: 'Read only. Station operators approve departures.',
      dateLabel: 'Date',
      statusLabel: 'Status',
      allStatuses: 'All statuses',
      tableTitle: 'Departure records',
      colTime: 'Time',
      colPlate: 'Plate',
      colRoute: 'Route',
      colSeats: 'Seats',
      colApproval: 'Approval',
      colStatus: 'Status',
      emptyFiltered: 'No departure records match the selected status.',
    },
    audit: {
      title: 'Audit trail',
      subtitle: 'Read only. Entries cannot be edited or deleted.',
      tableTitle: 'Station events',
      colTime: 'Time',
      colActor: 'Actor',
      colAction: 'Action',
      colRecord: 'Record',
      empty: 'No station audit events recorded yet.',
      searchLabel: 'Search',
      searchPlaceholder: 'Filter by action, actor, or record ID…',
      actionFilterLabel: 'Action',
      allActions: 'All actions',
      exportCsv: 'Export CSV',
      actorStationManager: 'Station manager',
      actions: {
        OPERATOR_CREATED: 'Operator created',
        OPERATOR_UPDATED: 'Operator updated',
        OPERATOR_SUSPENDED: 'Operator suspended',
        OPERATOR_REACTIVATED: 'Operator reactivated',
        OPERATOR_PASSWORD_RESET: 'Operator password reset',
        OPERATOR_REMOVED: 'Operator removed',
        DRIVER_CREATED: 'Driver registered',
        DRIVER_UPDATED: 'Driver updated',
        DRIVER_SUSPENDED: 'Driver suspended',
        DRIVER_REACTIVATED: 'Driver reactivated',
        DRIVER_PIN_RESET: 'Driver PIN reset',
        VEHICLE_CAPABILITY_UPDATED: 'Vehicle capability updated',
        FLAG_CORRECTED: 'Flag corrected',
        FLAG_ESCALATED: 'Flag escalated',
        TARIFF_CREATED: 'Tariff created',
        TARIFF_UPDATED: 'Tariff updated',
        TARIFF_DEACTIVATED: 'Tariff disabled',
        TARIFF_REACTIVATED: 'Tariff enabled',
        MANAGER_PASSWORD_CHANGED: 'Manager password changed',
      },
    },
    errorState: {
      title: 'Station oversight',
      subtitle: 'Data could not be loaded',
      cardTitle: "We couldn't load station data",
      cardText: 'Check your connection, then try again.',
      retry: 'Try again',
    },
    login: {
      brandTagline: 'Intercity departure management',
      brandMeta: 'Station Manager portal · Ministry of Logistics',
      heading: 'Sign in',
      subtitle: 'Access your terminal dashboard, operators, and departure reviews.',
      emailOrPhoneLabel: 'Email or phone',
      emailLabel: 'Manager Email',
      emailPlaceholder: '+2519XXXXXXXX',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      showPassword: 'Show',
      hidePassword: 'Hide',
      rememberMe: 'Keep me signed in on this device',
      submit: 'Sign in',
      demoNote: 'Demo account:',
      demoPasswordLabel: 'Password:',
      errorInvalidEmail: 'Enter a valid email address.',
      errorInvalidIdentifier: 'Enter a valid email or Ethiopian phone number.',
      errorPasswordRequired: 'Password is required.',
      errorShortPassword: 'Password must be at least 6 characters.',
      errorFailed: 'Sign in failed.',
      heroLine1: 'Every scheduled departure,',
      heroLine2: 'dispatched right on time.',
      heroSub: 'Manage operators, drivers, vehicles, route tariffs, flagged departures, and station audits from one terminal workspace.',
      welcomeBack: 'Welcome Back',
      welcomeSubtitle: 'Sign in to Safar Station Manager',
    },
    dashboard: {
      title: 'Station oversight',
      subtitle: 'Scoped analytics, operator oversight, and flagged unapproved departures',
      alertTitle: 'Action Required',
      alertSingle: '1 unapproved departure was flagged and needs post-departure review.',
      alertSinglePlate: (plate, time) => `1 vehicle flagged without clearance: ${plate} at ${time}`,
      alertMultiple: (count) => `${count} vehicles flagged without clearance`,
      reviewFlagsBtn: 'Review flag',
      allClearTitle: 'All departures reviewed',
      allClearBody: 'No open flagged departures for this station.',
      kpiDepartures: 'Departures today',
      kpiDeparturesHint: 'Scheduled & dispatched',
      kpiDeparturesQueueHint: (count) => `${count} active queue records`,
      kpiPendingApproval: 'Pending approval',
      kpiPendingApprovalHint: 'Waiting on operators',
      kpiSeatsSold: 'Seats sold',
      kpiSeatsSoldHint: 'Online and walk-in',
      kpiFlagged: 'Open flagged trips',
      kpiFlaggedOpenHint: 'Needs manager review',
      kpiFlaggedClearHint: 'All flags resolved',
      kpiRevenue: 'Revenue',
      kpiRevenueHint: 'Today',
      kpiOnTime: 'On-Time Rate',
      kpiOnTimeHint: 'Schedule adherence',
      recentDeparturesTitle: 'Recent departures',
      emptyDepartures: 'No departures recorded yet.',
      operatorsOnDutyTitle: 'Operators on duty',
      emptyOperators: 'No operators assigned yet.',
      colTime: 'Time',
      colSeats: 'Seats',
      colApproval: 'Approval',
      colOperator: 'Operator',
      colPhone: 'Phone',
      colEmail: 'Email',
      actionView: 'View',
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
      title: 'Station operators',
      subtitle: 'Accounts that can approve departures at this station',
      addBtn: 'Add operator',
      statTotal: 'Total',
      statActive: 'Active',
      statSuspended: 'Suspended',
      searchLabel: 'Search operators',
      searchPlaceholder: 'Search by name, email, or phone…',
      filterAll: 'All',
      filterActive: 'Active',
      filterSuspended: 'Suspended',
      colName: 'Operator',
      colEmail: 'Email',
      colPhone: 'Phone',
      colStatus: 'Status',
      colActions: 'Actions',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      statusLocked: 'Locked',
      preferredLangLabel: 'Preferred language',
      createAccountBtn: 'Create account',
      suspensionReasonLabel: 'Suspension reason',
      suspendConfirmTitle: (name) => `Suspend ${name}?`,
      reactivateConfirmTitle: (name) => `Reactivate ${name}?`,
      suspendConfirmBody: 'They lose access to this station immediately. Past records and audit history are kept.',
      reactivateConfirmBody: 'Their operator access to this station will be restored immediately.',
      errorCreateFailed: 'Failed to create operator.',
      errorUpdateFailed: 'Failed to update operator status.',
      actionSuspend: 'Suspend',
      actionSuspendOperator: 'Suspend operator',
      actionReactivate: 'Reactivate',
      actionReactivateOperator: 'Reactivate operator',
      actionRemove: 'Remove',
      actionView: 'View',
      emptyAll: 'No operators assigned to this station yet.',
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
      title: 'Drivers & vehicles',
      subtitle: 'Read only. Station operators perform vehicle inspections.',
      tabDrivers: 'Drivers',
      tabDriversCount: (count) => `Registered drivers (${count})`,
      tabVehicles: 'Vehicles',
      tabVehiclesCount: (count) => `Vehicles (${count})`,
      registeredDriversTitle: 'Registered drivers',
      stationVehiclesTitle: 'Station vehicles',
      statDrivers: 'Drivers',
      statVehicles: 'Vehicles',
      statPassed: 'Passed',
      statPending: 'Pending',
      statSuspended: 'Suspended',
      searchLabel: 'Search drivers and vehicles',
      searchShortLabel: 'Search',
      searchShortPlaceholder: 'Name, National ID or plate',
      searchDriversPlaceholder: 'Search by driver, NID, license, or plate…',
      searchVehiclesPlaceholder: 'Search by plate, model, or driver…',
      filterAll: 'All',
      statusPassed: 'Passed',
      statusPending: 'Pending',
      statusSuspended: 'Suspended',
      statusUnlinked: 'Unassigned',
      colDriver: 'Driver',
      colNationalId: 'National ID',
      colLicense: 'Licence',
      colLicenseStatus: 'Licence status',
      colLicenseExpiry: 'Licence expiry',
      colVehicle: 'Vehicle',
      seatsCountLabel: (count) => `${count} seats`,
      colPlate: 'Plate',
      colTrips: 'Trips',
      colCapability: 'Capability',
      colModel: 'Model',
      colSeats: 'Seats',
      colAssignedDriver: 'Driver',
      colLastInspection: 'Last inspection',
      colActions: 'Actions',
      actionView: 'View',
      actionRemove: 'Remove',
      actionInspect: 'Inspect',
      actionInspectVehicle: 'Inspect vehicle',
      errorSaveFailed: 'Failed to save vehicle status.',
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
      actionManage: 'Manage',
      actionView: 'View',
      flagsTitle: 'Flags',
      subtitleEmpty: 'Departures that left without approval',
      subtitleHasFlags: 'Record what happened. The original flag stays in the audit trail.',
      emptyTitle: 'No flagged departures',
      emptyText: 'Every departure in this period was approved.',
      colDate: 'Date',
      colDriver: 'Driver',
      colPlate: 'Plate',
      toastSaved: 'Correction saved to the audit trail',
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
      approvalCodeLabel: 'Approval code',
      approvalNone: 'None issued',
      flagReasonLabel: 'Flag reason',
      btnSaveCorrection: 'Save correction',
      btnEscalateShort: 'Escalate',
      errorSaveFailed: 'Failed to save correction.',
      auditResolvedTitle: 'Correction saved',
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
      onlyStationSuffix: (station) => `${station} only`,
      reportTypeLabel: 'Report type',
      reportTypes: {
        departures: 'Departures',
        revenue: 'Revenue',
        compliance: 'Compliance',
      },
      kpiFlagged: 'Flagged',
      errorLoadFailed: 'Failed to load reports.',
      errorExportCsv: 'CSV export failed.',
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
      operators: 'ኦፕሬተሮች',
      drivers: 'ሹፌሮች እና ተሽከርካሪዎች',
      vehicles: 'ተሽከርካሪዎች',
      users: 'የተጠቃሚዎች አስተዳደር',
      tariffs: 'ታሪፎች',
      departures: 'ጉዞዎች',
      approvals: 'ምልክት የተደረገባቸው ጉዞዎች',
      reports: 'ሪፖርቶች',
      audit: 'የኦዲት መዝገብ',
    },
    profile: {
      title: 'የይለፍ ቃል ቀይር',
      subtitle: 'የጣቢያ ሥራ አስኪያጅ መለያዎን የይለፍ ቃል ያዘምኑ።',
      currentPasswordLabel: 'የአሁኑ የይለፍ ቃል',
      newPasswordLabel: 'አዲስ የይለፍ ቃል',
      confirmPasswordLabel: 'አዲሱን የይለፍ ቃል ያረጋግጡ',
      saveBtn: 'የይለፍ ቃል አዘምን',
      cancel: 'ሰርዝ',
      close: 'ዝጋ',
      errorMismatch: 'አዲሶቹ የይለፍ ቃላት አይዛመዱም።',
      errorShort: 'አዲሱ የይለፍ ቃል ቢያንስ 6 ቁምፊዎች መሆን አለበት።',
      errorFailed: 'የይለፍ ቃል ማዘመን አልተሳካም።',
      toastSaved: 'የይለፍ ቃል በተሳካ ሁኔታ ተዘምኗል',
    },
    users: {
      title: 'የጣቢያ ተጠቃሚዎች አስተዳደር',
      subtitle: 'ለዚህ ጣቢያ የተመደቡ ኦፕሬተሮችን እና ሹፌሮችን ያስተዳድሩ።',
      tabOperators: (count) => `ኦፕሬተሮች (${count})`,
      tabDrivers: (count) => `ሹፌሮች (${count})`,
      actionEdit: 'አስተካክል',
      editOperatorTitle: 'ኦፕሬተር አስተካክል',
      editSaveBtn: 'ለውጦችን አስቀምጥ',
      initialPasswordLabel: 'የመጀመሪያ የይለፍ ቃል (አማራጭ)',
      initialPasswordPlaceholder: 'ባዶ ከሆነ ነባሪ የይለፍ ቃል ይጠቀማል',
      actionResetPassword: 'የይለፍ ቃል ቀይር',
      resetPasswordTitle: (name) => `ለ${name} የይለፍ ቃል ቀይር`,
      resetPasswordLabel: 'አዲስ የይለፍ ቃል',
      resetPasswordPlaceholder: 'ቢያንስ 6 ቁምፊዎች',
      resetPasswordBtn: 'የይለፍ ቃል ቀይር',
      errorShortPassword: 'የይለፍ ቃሉ ቢያንስ 6 ቁምፊዎች መሆን አለበት።',
      toastOperatorUpdated: 'የኦፕሬተር መረጃ ተዘምኗል',
      toastPasswordReset: 'የኦፕሬተር የይለፍ ቃል ተቀይሯል',
      toastOperatorRemoved: 'ኦፕሬተሩ ከጣቢያው ተወግዷል',
      toastDriverCreated: 'ሹፌር ተመዝግቧል እና በኦዲት መዝገብ ተቀምጧል',
      toastDriverUpdated: 'የሹፌር ሁኔታ ተዘምኗል',
      toastPinReset: 'የሹፌር ፒን ተቀይሯል',
      driverSectionTitle: 'የጣቢያ ሹፌር መለያዎች',
      addDriverBtn: 'ሹፌር መዝግብ',
      addDriverTitle: 'የጣቢያ ሹፌር መዝግብ',
      addDriverSubtitle: 'ለዚህ ጣቢያ አዲስ ሹፌር እና ተሽከርካሪ ይመዝግቡ።',
      statActive: 'ንቁ',
      statSuspended: 'የታገዱ',
      statExpired: 'ፈቃድ ያለፈበት',
      filterAll: 'ሁሉም',
      searchDriversPlaceholder: 'በስም፣ ስልክ፣ መታወቂያ፣ ፈቃድ ወይም ሰሌዳ ይፈልጉ…',
      plateLabel: 'ሰሌዳ ቁጥር',
      licenseNoLabel: 'የመንጃ ፈቃድ ቁጥር',
      licenseExpiryLabel: 'የመንጃ ፈቃድ ማብቂያ',
      permitExpiryLabel: 'የመስመር ፈቃድ ማብቂያ',
      seatCapacityLabel: 'የመቀመጫ ብዛት',
      initialPinLabel: 'ባለ 6 አሃዝ ፒን (አማራጭ)',
      initialPinPlaceholder: 'ነባሪ 123456',
      createDriverBtn: 'ሹፌር መዝግብ',
      actionSuspendDriver: 'ሹፌር አግድ',
      actionReactivateDriver: 'ሹፌር መልሰህ አንቃ',
      actionResetPin: 'ፒን ቀይር',
      resetPinTitle: (name) => `ለ${name} ፒን ቀይር`,
      resetPinLabel: 'አዲስ ባለ 6 አሃዝ ፒን',
      resetPinBtn: 'አዲስ ፒን አስቀምጥ',
      errorPinInvalid: 'ፒን በትክክል 6 አሃዞች መሆን አለበት።',
      errorRequiredField: 'ይህ መስክ አስፈላጊ ነው።',
      errorSeatsInvalid: 'የመቀመጫ ብዛት ከ4 እስከ 80 መሆን አለበት።',
      suspendDriverTitle: (name) => `${name} ይታገድ?`,
      reactivateDriverTitle: (name) => `${name} መልሶ ይንቃ?`,
      suspendDriverBody: 'ይህ ሹፌር መልሶ እስኪነቃ ድረስ ጉዞ መጀመር አይችልም።',
      reactivateDriverBody: 'የዚህ ሹፌር መለያ መልሶ እንዲነቃ ይፈልጋሉ?',
      colStatus: 'ሁኔታ',
      statusActive: 'ንቁ',
      statusSuspended: 'ታግዷል',
      statusExpired: 'ጊዜው አልፏል',
    },
    tariffs: {
      title: 'የመስመር ታሪፎች',
      subtitle: 'ከዚህ ጣቢያ ለሚነሱ መስመሮች መደበኛ የአንድ መቀመጫ ታሪፍ (ብር) ይመድቡ።',
      tableTitle: 'የጣቢያ መስመሮች',
      colRoute: 'መስመር',
      colStops: 'ማቆሚያዎች',
      colFare: 'መደበኛ ታሪፍ',
      colUpdated: 'መጨረሻ የተዘመነው',
      colUpdatedBy: 'ያዘመነው',
      colStatus: 'ሁኔታ',
      statusActive: 'ንቁ',
      statusInactive: 'ቦዝኗል',
      actionEdit: 'ታሪፍ አስተካክል',
      actionDisable: 'አቦዝን',
      actionEnable: 'አንቃ',
      toastToggled: 'የታሪፍ ሁኔታ ተዘምኗል',
      addBtn: 'ታሪፍ ጨምር',
      addModalTitle: 'የመስመር ታሪፍ ጨምር',
      addModalSubtitle: 'ከዚህ ጣቢያ የሚነሳ አዲስ መስመር ይፍጠሩ እና መደበኛ ታሪፍ ይመድቡ።',
      destinationLabel: 'መድረሻ ከተማ',
      destinationPlaceholder: 'ለምሳሌ ድሬዳዋ',
      stopsLabel: 'ማቆሚያዎች',
      stopsPlaceholder: '0',
      createBtn: 'ታሪፍ ፍጠር',
      toastCreated: 'አዲስ ታሪፍ ተጨምሯል እና በኦዲት መዝገብ ተቀምጧል',
      errorDestinationRequired: 'መድረሻ ከተማ ያስገቡ (ቢያንስ 2 ቁምፊዎች)።',
      errorInvalidStops: 'ከ0 እስከ 50 መካከል ያለ ሙሉ ቁጥር ያስገቡ።',
      empty: 'ለዚህ ጣቢያ የተመደበ መስመር የለም።',
      modalTitle: 'የመስመር ታሪፍ አዘምን',
      modalSubtitle: (route) => `${route} · መደበኛ ታሪፍ በብር`,
      fareLabel: 'የአንድ መቀመጫ ታሪፍ (ብር)',
      farePlaceholder: 'ለምሳሌ 650',
      reasonLabel: 'ምክንያት (አማራጭ)',
      reasonPlaceholder: 'ለምሳሌ የታሪፍ ማስተካከያ',
      cancel: 'ሰርዝ',
      save: 'ታሪፍ አስቀምጥ',
      close: 'ዝጋ',
      errorInvalidFare: 'ከ1 እስከ 10,000 ብር መካከል ትክክለኛ ታሪፍ ያስገቡ።',
      errorSaveFailed: 'ታሪፉን ማዘመን አልተሳካም።',
      toastSaved: 'ታሪፉ ተዘምኗል እና በኦዲት መዝገብ ተቀምጧል',
    },
    tripStatus: {
      boarding: 'በመሳፈር ላይ',
      approved: 'ጸድቋል',
      pending: 'በመጠባበቅ ላይ',
      departed: 'ተነስቷል',
      flagged: 'ምልክት የተደረገበት',
      corrected: 'ተስተካክሏል',
      escalated: 'ወደ ክልል ተመርቷል',
    },
    licenseStatus: {
      valid: 'ትክክለኛ',
      expired: 'ጊዜው አልፏል',
      suspended: 'ታግዷል',
    },
    departures: {
      title: 'ጉዞዎች',
      subtitle: 'ለንባብ ብቻ። የጣቢያ ኦፕሬተሮች ጉዞዎችን ያጸድቃሉ።',
      dateLabel: 'ቀን',
      statusLabel: 'ሁኔታ',
      allStatuses: 'ሁሉም ሁኔታዎች',
      tableTitle: 'የጉዞ መዝገቦች',
      colTime: 'ሰዓት',
      colPlate: 'ሰሌዳ',
      colRoute: 'መስመር',
      colSeats: 'መቀመጫዎች',
      colApproval: 'ማጽደቂያ',
      colStatus: 'ሁኔታ',
      emptyFiltered: 'ከተመረጠው ሁኔታ ጋር የሚዛመድ ጉዞ የለም።',
    },
    audit: {
      title: 'የኦዲት መዝገብ',
      subtitle: 'ለንባብ ብቻ። መዝገቦች ሊቀየሩ ወይም ሊሰረዙ አይችሉም።',
      tableTitle: 'የጣቢያ ክስተቶች',
      colTime: 'ሰዓት',
      colActor: 'ፈጻሚ',
      colAction: 'ተግባር',
      colRecord: 'መዝገብ',
      empty: 'እስካሁን የተመዘገበ የኦዲት ክስተት የለም።',
      searchLabel: 'ፈልግ',
      searchPlaceholder: 'በተግባር፣ ፈጻሚ ወይም መለያ ይፈልጉ…',
      actionFilterLabel: 'ተግባር',
      allActions: 'ሁሉም ተግባራት',
      exportCsv: 'CSV አውርድ',
      actorStationManager: 'የጣቢያ ሥራ አስኪያጅ',
      actions: {
        OPERATOR_CREATED: 'ኦፕሬተር ተፈጥሯል',
        OPERATOR_UPDATED: 'ኦፕሬተር ተዘምኗል',
        OPERATOR_SUSPENDED: 'ኦፕሬተር ታግዷል',
        OPERATOR_REACTIVATED: 'ኦፕሬተር እንደገና ነቅቷል',
        OPERATOR_PASSWORD_RESET: 'የኦፕሬተር የይለፍ ቃል ተቀይሯል',
        OPERATOR_REMOVED: 'ኦፕሬተር ተወግዷል',
        DRIVER_CREATED: 'ሹፌር ተመዝግቧል',
        DRIVER_UPDATED: 'ሹፌር ተዘምኗል',
        DRIVER_SUSPENDED: 'ሹፌር ታግዷል',
        DRIVER_REACTIVATED: 'ሹፌር መልሶ ነቅቷል',
        DRIVER_PIN_RESET: 'የሹፌር ፒን ተቀይሯል',
        VEHICLE_CAPABILITY_UPDATED: 'የተሽከርካሪ ብቃት ተዘምኗል',
        FLAG_CORRECTED: 'ምልክት ተስተካክሏል',
        FLAG_ESCALATED: 'ምልክት ወደ ክልል ተመርቷል',
        TARIFF_CREATED: 'ታሪፍ ተፈጥሯል',
        TARIFF_UPDATED: 'ታሪፍ ተዘምኗል',
        TARIFF_DEACTIVATED: 'ታሪፍ ቦዝኗል',
        TARIFF_REACTIVATED: 'ታሪፍ ነቅቷል',
        MANAGER_PASSWORD_CHANGED: 'የሥራ አስኪያጅ የይለፍ ቃል ተቀይሯል',
      },
    },
    errorState: {
      title: 'የጣቢያ ቁጥጥር',
      subtitle: 'መረጃ መጫን አልተቻለም',
      cardTitle: 'የጣቢያ መረጃ መጫን አልቻልንም',
      cardText: 'ግንኙነትዎን ያረጋግጡ እና እንደገና ይሞክሩ።',
      retry: 'እንደገና ሞክር',
    },
    login: {
      brandTagline: 'የከተማ-ለከተማ ጉዞ አስተዳደር',
      brandMeta: 'የጣቢያ ሥራ አስኪያጅ ፖርታል · ሎጂስቲክስ ሚኒስቴር',
      heading: 'ግባ',
      subtitle: 'የጣቢያዎን ዳሽቦርድ፣ ኦፕሬተሮች እና የጉዞ ግምገማዎች ይድረሱ።',
      emailOrPhoneLabel: 'ኢሜይል ወይም ስልክ',
      emailLabel: 'የሥራ አስኪያጅ ኢሜይል',
      emailPlaceholder: '+2519XXXXXXXX',
      passwordLabel: 'የይለፍ ቃል',
      passwordPlaceholder: 'የይለፍ ቃልዎን ያስገቡ',
      showPassword: 'አሳይ',
      hidePassword: 'ደብቅ',
      rememberMe: 'በዚህ መሣሪያ ላይ በመግቢያ ሁኔታ አቆየኝ',
      submit: 'ግባ',
      demoNote: 'የሙከራ መለያ፦',
      demoPasswordLabel: 'የይለፍ ቃል፦',
      errorInvalidEmail: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      errorInvalidIdentifier: 'ትክክለኛ ኢሜይል ወይም የኢትዮጵያ ስልክ ቁጥር ያስገቡ።',
      errorPasswordRequired: 'የይለፍ ቃል ያስፈልጋል።',
      errorShortPassword: 'የይለፍ ቃሉ ቢያንስ 6 ቁምፊዎች መሆን አለበት።',
      errorFailed: 'መግባት አልተሳካም።',
      heroLine1: 'እያንዳንዱ የታቀደ ጉዞ፣',
      heroLine2: 'በሰዓቱ ይጀመራል።',
      heroSub: 'ኦፕሬተሮችን፣ ሹፌሮችን፣ ተሽከርካሪዎችን፣ ታሪፎችን እና የጣቢያ ኦዲቶችን በአንድ ቦታ ያስተዳድሩ።',
      welcomeBack: 'እንኳን ደህና መጡ',
      welcomeSubtitle: 'ወደ Safar የጣቢያ ሥራ አስኪያጅ ይግቡ',
    },
    dashboard: {
      title: 'የጣቢያ ቁጥጥር',
      subtitle: 'የጣቢያ መረጃ፣ የኦፕሬተሮች ቁጥጥር እና ያልተፈቀዱ ጉዞዎች ግምገማ',
      alertTitle: 'ትኩረት ያስፈልጋል',
      alertSingle: '1 ያልተፈቀደ ጉዞ ምልክት ተደርጎበታል እና የድህረ-ጉዞ ግምገማ ያስፈልገዋል።',
      alertSinglePlate: (plate, time) => `1 ተሽከርካሪ ያለ ፈቃድ ምልክት ተደርጎበታል፦ ${plate} በ${time}`,
      alertMultiple: (count) => `${count} ተሽከርካሪዎች ያለ ፈቃድ ምልክት ተደርጎባቸዋል`,
      reviewFlagsBtn: 'ምልክቱን ይመልከቱ',
      allClearTitle: 'ሁሉም ጉዞዎች ተገምግመዋል',
      allClearBody: 'ለዚህ ጣቢያ ያልተፈቱ ምልክት የተደረገባቸው ጉዞዎች የሉም።',
      kpiDepartures: 'የዛሬ ጉዞዎች',
      kpiDeparturesHint: 'የታቀዱና የተላኩ',
      kpiDeparturesQueueHint: (count) => `${count} ንቁ የወረፋ መዝገቦች`,
      kpiPendingApproval: 'ማጽደቂያ የሚጠብቁ',
      kpiPendingApprovalHint: 'ኦፕሬተሮችን በመጠባበቅ ላይ',
      kpiSeatsSold: 'የተሸጡ መቀመጫዎች',
      kpiSeatsSoldHint: 'በመስመር ላይ እና በአካል',
      kpiFlagged: 'ያልተፈቱ ምልክት ጉዞዎች',
      kpiFlaggedOpenHint: 'የሥራ አስኪያጅ ግምገማ ያስፈልጋል',
      kpiFlaggedClearHint: 'ሁሉም ተፈተዋል',
      kpiRevenue: 'ገቢ',
      kpiRevenueHint: 'ዛሬ',
      kpiOnTime: 'በሰዓቱ የመድረስ መጠን',
      kpiOnTimeHint: 'የመርሃ ግብር አፈጻጸም',
      recentDeparturesTitle: 'የቅርብ ጊዜ ጉዞዎች',
      emptyDepartures: 'እስካሁን የተመዘገበ ጉዞ የለም።',
      operatorsOnDutyTitle: 'በሥራ ላይ ያሉ ኦፕሬተሮች',
      emptyOperators: 'እስካሁን የተመደበ ኦፕሬተር የለም።',
      colTime: 'ሰዓት',
      colSeats: 'መቀመጫዎች',
      colApproval: 'ማጽደቂያ',
      colOperator: 'ኦፕሬተር',
      colPhone: 'ስልክ',
      colEmail: 'ኢሜይል',
      actionView: 'ይመልከቱ',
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
      statusLocked: 'ተቆልፏል',
      preferredLangLabel: 'የሚመረጥ ቋንቋ',
      createAccountBtn: 'መለያ ፍጠር',
      suspensionReasonLabel: 'የእገዳ ምክንያት',
      suspendConfirmTitle: (name) => `${name} ይታገድ?`,
      reactivateConfirmTitle: (name) => `${name} መልሶ ይንቃ?`,
      suspendConfirmBody: 'የዚህን ጣቢያ መዳረሻ ወዲያውኑ ያጣሉ። የቀድሞ መዝገቦችና የኦዲት ታሪክ ይጠበቃሉ።',
      reactivateConfirmBody: 'ለዚህ ጣቢያ ያላቸው የኦፕሬተር መዳረሻ ወዲያውኑ ይመለሳል።',
      errorCreateFailed: 'ኦፕሬተር መፍጠር አልተሳካም።',
      errorUpdateFailed: 'የኦፕሬተር ሁኔታ ማዘመን አልተሳካም።',
      actionSuspend: 'አግድ',
      actionSuspendOperator: 'ኦፕሬተር አግድ',
      actionReactivate: 'መልሰህ አንቃ',
      actionReactivateOperator: 'ኦፕሬተር መልሰህ አንቃ',
      actionRemove: 'አስወግድ',
      actionView: 'ይመልከቱ',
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
      subtitle: 'ለንባብ ብቻ። የጣቢያ ኦፕሬተሮች የተሽከርካሪ ምርመራ ያካሂዳሉ።',
      tabDrivers: 'ሹፌሮች',
      tabDriversCount: (count) => `የተመዘገቡ ሹፌሮች (${count})`,
      tabVehicles: 'ተሽከርካሪዎች',
      tabVehiclesCount: (count) => `ተሽከርካሪዎች (${count})`,
      registeredDriversTitle: 'የተመዘገቡ ሹፌሮች',
      stationVehiclesTitle: 'የጣቢያ ተሽከርካሪዎች',
      statDrivers: 'ሹፌሮች',
      statVehicles: 'ተሽከርካሪዎች',
      statPassed: 'ብቁ',
      statPending: 'በመጠባበቅ ላይ',
      statSuspended: 'የታገዱ',
      searchLabel: 'ሹፌሮችን እና ተሽከርካሪዎችን ይፈልጉ',
      searchShortLabel: 'ፈልግ',
      searchShortPlaceholder: 'ስም፣ ብሔራዊ መታወቂያ ወይም ሰሌዳ',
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
      colLicenseStatus: 'የፈቃድ ሁኔታ',
      colLicenseExpiry: 'የፈቃድ ማብቂያ ቀን',
      colVehicle: 'ተሽከርካሪ',
      seatsCountLabel: (count) => `${count} መቀመጫዎች`,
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
      actionInspectVehicle: 'ተሽከርካሪ መርምር',
      errorSaveFailed: 'የተሽከርካሪ ሁኔታ ማስቀመጥ አልተሳካም።',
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
      actionManage: 'አስተዳድር',
      actionView: 'ይመልከቱ',
      flagsTitle: 'ምልክቶች',
      subtitleEmpty: 'ያለ ፈቃድ የተነሱ ጉዞዎች',
      subtitleHasFlags: 'የተፈጠረውን ይመዝግቡ። የመጀመሪያው ምልክት በኦዲት መዝገብ ውስጥ ይቆያል።',
      emptyTitle: 'ምልክት የተደረገባቸው ጉዞዎች የሉም',
      emptyText: 'በዚህ ጊዜ ውስጥ ያሉ ሁሉም ጉዞዎች ጸድቀዋል።',
      colDate: 'ቀን',
      colDriver: 'ሹፌር',
      colPlate: 'ሰሌዳ',
      toastSaved: 'እርምቱ በኦዲት መዝገብ ውስጥ ተቀምጧል',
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
      approvalCodeLabel: 'የማጽደቂያ ኮድ',
      approvalNone: 'አልተሰጠም',
      flagReasonLabel: 'የምልክት ምክንያት',
      btnSaveCorrection: 'እርምቱን አስቀምጥ',
      btnEscalateShort: 'ወደ ክልል አስተላልፍ',
      errorSaveFailed: 'እርምቱን ማስቀመጥ አልተሳካም።',
      auditResolvedTitle: 'እርምቱ ተቀምጧል',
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
      onlyStationSuffix: (station) => `${station} ብቻ`,
      reportTypeLabel: 'የሪፖርት ዓይነት',
      reportTypes: {
        departures: 'ጉዞዎች',
        revenue: 'ገቢ',
        compliance: 'ተገዢነት',
      },
      kpiFlagged: 'ምልክት የተደረገባቸው',
      errorLoadFailed: 'ሪፖርቶችን መጫን አልተሳካም።',
      errorExportCsv: 'CSV ማውረድ አልተሳካም።',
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
      operators: 'Ooppireetaroota',
      drivers: 'Konkolaachiftoota fi Konkolaattota',
      vehicles: 'Konkolaattota',
      users: 'Bulchiinsa fayyadamtootaa',
      tariffs: 'Taarifa',
      departures: 'Imala',
      approvals: 'Imala Mallatteeffaman',
      reports: 'Gabaasa',
      audit: 'Galmee Odiitii',
    },
    profile: {
      title: 'Jecha darbii jijjiiri',
      subtitle: 'Jecha darbii akkaawuntii bulchaa buufata keetii haaromsi.',
      currentPasswordLabel: 'Jecha darbii ammaa',
      newPasswordLabel: 'Jecha darbii haaraa',
      confirmPasswordLabel: 'Jecha darbii haaraa mirkaneessi',
      saveBtn: 'Jecha darbii haaromsi',
      cancel: 'Haqi',
      close: 'Cufi',
      errorMismatch: 'Jechoonni darbii haaraan wal hin simne.',
      errorShort: 'Jechi darbii haaraan yoo xiqqaate arfii 6 qabaachuu qaba.',
      errorFailed: 'Jecha darbii haaromsuun hin milkoofne.',
      toastSaved: 'Jechi darbii milkaa’inaan haaromfameera',
    },
    users: {
      title: 'Bulchiinsa fayyadamtoota buufataa',
      subtitle: 'Ooppireetarootaa fi konkolaachiftoota buufata kanaaf ramadaman bulchi.',
      tabOperators: (count) => `Ooppireetaroota (${count})`,
      tabDrivers: (count) => `Konkolaachiftoota (${count})`,
      actionEdit: 'Gulaali',
      editOperatorTitle: 'Ooppireetara gulaali',
      editSaveBtn: 'Jijjiirama olkaa’i',
      initialPasswordLabel: 'Jecha darbii jalqabaa (filannoo)',
      initialPasswordPlaceholder: 'Duwwaa yoo ta’e jecha darbii duraa fayyadama',
      actionResetPassword: 'Jecha darbii jijjiiri',
      resetPasswordTitle: (name) => `Jecha darbii ${name} jijjiiri`,
      resetPasswordLabel: 'Jecha darbii haaraa',
      resetPasswordPlaceholder: 'Yoo xiqqaate arfii 6',
      resetPasswordBtn: 'Jecha darbii jijjiiri',
      errorShortPassword: 'Jechi darbii yoo xiqqaate arfii 6 qabaachuu qaba.',
      toastOperatorUpdated: 'Odeeffannoon ooppireetaraa haaromfameera',
      toastPasswordReset: 'Jechi darbii ooppireetaraa jijjiirameera',
      toastOperatorRemoved: 'Ooppireetarri buufata irraa haqameera',
      toastDriverCreated: 'Konkolaachisaan galmaa’ee galmee odiitii keessatti olkaa’ameera',
      toastDriverUpdated: 'Haalli konkolaachisaa haaromfameera',
      toastPinReset: 'PIN konkolaachisaa jijjiirameera',
      driverSectionTitle: 'Akkaawuntii konkolaachiftoota buufataa',
      addDriverBtn: 'Konkolaachisaa galmeessi',
      addDriverTitle: 'Konkolaachisaa buufataa galmeessi',
      addDriverSubtitle: 'Akkaawuntii konkolaachisaa fi konkolaataa buufata kanaaf dabali.',
      statActive: 'Hojii Irra',
      statSuspended: 'Dhorkaman',
      statExpired: 'Yeroon darbe',
      filterAll: 'Hunda',
      searchDriversPlaceholder: 'Maqaa, bilbila, NID, hayyama ykn gabateen barbaadi…',
      plateLabel: 'Lakkoofsa gabatee',
      licenseNoLabel: 'Lakkoofsa hayyamaa',
      licenseExpiryLabel: 'Yeroo dhumaa hayyamaa',
      permitExpiryLabel: 'Yeroo dhumaa eeyyama daandii',
      seatCapacityLabel: 'Baay’ina teessoo',
      initialPinLabel: 'PIN dijiitii 6 jalqabaa (filannoo)',
      initialPinPlaceholder: 'Duraa 123456',
      createDriverBtn: 'Konkolaachisaa galmeessi',
      actionSuspendDriver: 'Konkolaachisaa dhorki',
      actionReactivateDriver: 'Konkolaachisaa deebisi',
      actionResetPin: 'PIN jijjiiri',
      resetPinTitle: (name) => `PIN ${name} jijjiiri`,
      resetPinLabel: 'PIN dijiitii 6 haaraa',
      resetPinBtn: 'PIN haaraa olkaa’i',
      errorPinInvalid: 'PIN dijiitii 6 qofa ta’uu qaba.',
      errorRequiredField: 'Kunis barbaachisaadha.',
      errorSeatsInvalid: 'Baay’inni teessoo 4 hanga 80 ta’uu qaba.',
      suspendDriverTitle: (name) => `${name} haa dhorkamuu?`,
      reactivateDriverTitle: (name) => `${name} haa deebi’uu?`,
      suspendDriverBody: 'Konkolaachisaan kun hanga deebifamutti imala jalqabuu hin danda’u.',
      reactivateDriverBody: 'Akkaawuntiin konkolaachisaa kanaa haa deebi’uu?',
      colStatus: 'Haala',
      statusActive: 'Hojii Irra',
      statusSuspended: 'Dhorkameera',
      statusExpired: 'Yeroon Darbe',
    },
    tariffs: {
      title: 'Taarifa daandii',
      subtitle: 'Daandiiwwan buufata kana irraa ka’aniif kaffaltii seeraa teessoo tokkoo (ETB) ramadi.',
      tableTitle: 'Daandiiwwan buufataa',
      colRoute: 'Daandii',
      colStops: 'Dhaabbiiwwan',
      colFare: 'Taarifa seeraa',
      colUpdated: 'Kan haaromfame',
      colUpdatedBy: 'Kan haaromse',
      colStatus: 'Haala',
      statusActive: 'Hojii Irra',
      statusInactive: 'Dhaabbate',
      actionEdit: 'Taarifa gulaali',
      actionDisable: 'Dhaabi',
      actionEnable: 'Banuu',
      toastToggled: 'Haalli taarifaa haaromfameera',
      addBtn: 'Taarifa dabali',
      addModalTitle: 'Taarifa daandii dabali',
      addModalSubtitle: 'Daandii haaraa buufata kana irraa ka’u uumiitii taarifa seeraa ramadi.',
      destinationLabel: 'Magaalaa gahumsaa',
      destinationPlaceholder: 'fkn. Dirree Dhawaa',
      stopsLabel: 'Dhaabbiiwwan',
      stopsPlaceholder: '0',
      createBtn: 'Taarifa uumi',
      toastCreated: 'Taarifni haaraan dabalamee galmee odiitii keessatti olkaa’ameera',
      errorDestinationRequired: 'Magaalaa gahumsaa galchi (yoo xiqqaate arfii 2).',
      errorInvalidStops: 'Lakkoofsa guutuu 0 hanga 50 gidduu galchi.',
      empty: 'Buufata kanaaf daandiin ramadame hin jiru.',
      modalTitle: 'Taarifa daandii haaromsi',
      modalSubtitle: (route) => `${route} · Taarifa seeraa ETB tiin`,
      fareLabel: 'Kaffaltii teessoo tokkoo (ETB)',
      farePlaceholder: 'fkn. 650',
      reasonLabel: 'Sababa (filannoo)',
      reasonPlaceholder: 'fkn. Sirreeffama taarifaa',
      cancel: 'Haqi',
      save: 'Taarifa olkaa’i',
      close: 'Cufi',
      errorInvalidFare: 'Taarifa sirrii 1 hanga 10,000 ETB gidduu galchi.',
      errorSaveFailed: 'Taarifa haaromsuun hin milkoofne.',
      toastSaved: 'Taarifni haaromfamee galmee odiitii keessatti olkaa’ameera',
    },
    tripStatus: {
      boarding: 'Yaabbachaa Jira',
      approved: 'Mirkanaa’e',
      pending: 'Eeggachaa Jira',
      departed: 'Ka’eera',
      flagged: 'Mallatteeffame',
      corrected: 'Sirreeffame',
      escalated: 'Naannootti Ergame',
    },
    licenseStatus: {
      valid: 'Sirrii',
      expired: 'Yeroon Darbe',
      suspended: 'Dhorkameera',
    },
    departures: {
      title: 'Imala',
      subtitle: 'Dubbisa qofa. Ooppireetaroonni buufataa imala mirkaneessu.',
      dateLabel: 'Guyyaa',
      statusLabel: 'Haala',
      allStatuses: 'Haala hunda',
      tableTitle: 'Galmee imalaa',
      colTime: 'Yeroo',
      colPlate: 'Gabatee',
      colRoute: 'Karaa',
      colSeats: 'Teessoo',
      colApproval: 'Mirkaneessa',
      colStatus: 'Haala',
      emptyFiltered: 'Haala filatame waliin imalli walsimu hin jiru.',
    },
    audit: {
      title: 'Galmee Odiitii',
      subtitle: 'Dubbisa qofa. Galmeen jijjiiramuu ykn haqamuu hin danda’u.',
      tableTitle: 'Taateewwan buufataa',
      colTime: 'Yeroo',
      colActor: 'Raawwataa',
      colAction: 'Tarkaanfii',
      colRecord: 'Galmee',
      empty: 'Taateen odiitii buufataa ammaaf hin galmaa’ine.',
      searchLabel: 'Barbaadi',
      searchPlaceholder: 'Tarkaanfii, raawwataa ykn lakk. galmeen barbaadi…',
      actionFilterLabel: 'Tarkaanfii',
      allActions: 'Tarkaanfii hunda',
      exportCsv: 'CSV Buusi',
      actorStationManager: 'Bulchaa buufataa',
      actions: {
        OPERATOR_CREATED: 'Ooppireetarri uumameera',
        OPERATOR_UPDATED: 'Ooppireetarri haaromfameera',
        OPERATOR_SUSPENDED: 'Ooppireetarri dhorkameera',
        OPERATOR_REACTIVATED: 'Ooppireetarri deebifameera',
        OPERATOR_PASSWORD_RESET: 'Jechi darbii ooppireetaraa jijjiirameera',
        OPERATOR_REMOVED: 'Ooppireetarri haqameera',
        DRIVER_CREATED: 'Konkolaachisaan galmaa’eera',
        DRIVER_UPDATED: 'Konkolaachisaan haaromfameera',
        DRIVER_SUSPENDED: 'Konkolaachisaan dhorkameera',
        DRIVER_REACTIVATED: 'Konkolaachisaan deebifameera',
        DRIVER_PIN_RESET: 'PIN konkolaachisaa jijjiirameera',
        VEHICLE_CAPABILITY_UPDATED: 'Gahumsi konkolaataa haaromfameera',
        FLAG_CORRECTED: 'Mallattoon sirreeffameera',
        FLAG_ESCALATED: 'Mallattoon naannootti ergameera',
        TARIFF_CREATED: 'Taarifni uumameera',
        TARIFF_UPDATED: 'Taarifni haaromfameera',
        TARIFF_DEACTIVATED: 'Taarifni dhaabbateera',
        TARIFF_REACTIVATED: 'Taarifni banameera',
        MANAGER_PASSWORD_CHANGED: 'Jechi darbii bulchaa jijjiirameera',
      },
    },
    errorState: {
      title: 'To’annoo buufataa',
      subtitle: 'Daataan fe’amuu hin dandeenye',
      cardTitle: 'Daataa buufataa fe’uu hin dandeenye',
      cardText: 'Walqunnamtii kee mirkaneessiitii irra deebi’ii yaali.',
      retry: 'Irra deebi’ii yaali',
    },
    login: {
      brandTagline: 'Bulchiinsa imala magaalaa gidduu',
      brandMeta: 'Poortaalii Bulchaa Buufataa · Ministeera Loojistiksii',
      heading: 'Seeni',
      subtitle: 'Daashboordii buufata keetii, ooppireetaroota fi gamaaggama imalaa argadhu.',
      emailOrPhoneLabel: 'Imeelii ykn bilbila',
      emailLabel: 'Imeelii Bulchaa',
      emailPlaceholder: '+2519XXXXXXXX',
      passwordLabel: 'Jecha Darbii',
      passwordPlaceholder: 'Jecha darbii kee galchi',
      showPassword: 'Agarsiisi',
      hidePassword: 'Dhoksi',
      rememberMe: 'Meeshaa kana irratti na yaadadhu',
      submit: 'Seeni',
      demoNote: 'Akkaawuntii yaalii:',
      demoPasswordLabel: 'Jecha darbii:',
      errorInvalidEmail: 'Imeelii sirrii ta’e galchi.',
      errorInvalidIdentifier: 'Imeelii ykn lakkoofsa bilbilaa Itoophiyaa sirrii galchi.',
      errorPasswordRequired: 'Jechi darbii barbaachisaadha.',
      errorShortPassword: 'Jechi darbii yoo xiqqaate arfii 6 qabaachuu qaba.',
      errorFailed: 'Seenuun hin milkoofne.',
      heroLine1: 'Imalli karoorfame hundi,',
      heroLine2: 'yeroon ni ka’a.',
      heroSub: 'Ooppireetaroota, konkolaachiftoota, konkolaattota, taarifa fi odiitii buufataa bakka tokkotti bulchi.',
      welcomeBack: 'Baga Nagaan Deebitan',
      welcomeSubtitle: 'Gara Safar Bulchaa Buufataa seeni',
    },
    dashboard: {
      title: 'To’annoo buufataa',
      subtitle: 'Xiinxala buufataa, to’annoo ooppireetarootaa fi imala eeyyama malee ka’an',
      alertTitle: 'Tarkaanfiin Barbaachisa',
      alertSingle: 'Imalli eeyyama malee ka’e 1 mallatteeffameera, gamaaggama barbaada.',
      alertSinglePlate: (plate, time) => `Konkolaataan 1 eeyyama malee mallatteeffameera: ${plate} sa’aatii ${time}`,
      alertMultiple: (count) => `Konkolaattonni ${count} eeyyama malee mallatteeffamaniiru`,
      reviewFlagsBtn: 'Mallattoo ilaali',
      allClearTitle: 'Imalaaleen hundi gamaaggamamaniiru',
      allClearBody: 'Buufata kanaaf imalaaleen mallatteeffaman banaa hin jiran.',
      kpiDepartures: "Imala har'aa",
      kpiDeparturesHint: 'Karoorfamee fi ergame',
      kpiDeparturesQueueHint: (count) => `Galmee tarree hojii irra jiru ${count}`,
      kpiPendingApproval: 'Mirkaneessa eeggachaa jira',
      kpiPendingApprovalHint: 'Ooppireetaroota eegaa jira',
      kpiSeatsSold: 'Teessoo gurguraman',
      kpiSeatsSoldHint: 'Toora interneetii fi qaamaan',
      kpiFlagged: 'Imala Mallatteeffaman Banaa',
      kpiFlaggedOpenHint: 'Gamaaggama bulchaa barbaada',
      kpiFlaggedClearHint: 'Hundi furmaata argatan',
      kpiRevenue: 'Galii',
      kpiRevenueHint: "Har'a",
      kpiOnTime: "Yeroon Ga'uu",
      kpiOnTimeHint: 'Hordoffii sagantaa',
      recentDeparturesTitle: 'Imala dhiyoo',
      emptyDepartures: 'Imalli galmaa’e ammaaf hin jiru.',
      operatorsOnDutyTitle: 'Ooppireetaroota hojii irraa',
      emptyOperators: 'Ooppireetarri ramadame ammaaf hin jiru.',
      colTime: 'Yeroo',
      colSeats: 'Teessoo',
      colApproval: 'Mirkaneessa',
      colOperator: 'Ooppireetara',
      colPhone: 'Bilbila',
      colEmail: 'Imeelii',
      actionView: 'Ilaali',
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
      statusLocked: 'Cufameera',
      preferredLangLabel: 'Afaan filatamu',
      createAccountBtn: 'Akkaawuntii uumi',
      suspensionReasonLabel: 'Sababa dhorkaa',
      suspendConfirmTitle: (name) => `${name} haa dhorkamuu?`,
      reactivateConfirmTitle: (name) => `${name} haa deebi’uu?`,
      suspendConfirmBody: 'Hayyama buufata kanaa yeruma sana dhabu. Galmeen duraa fi seenaan odiitii ni eegamu.',
      reactivateConfirmBody: 'Hayyamni ooppireetaraa buufata kanaa yeruma sana deebi’a.',
      errorCreateFailed: 'Ooppireetara uumuun hin milkoofne.',
      errorUpdateFailed: 'Haala ooppireetaraa haaromsuun hin milkoofne.',
      actionSuspend: 'Dhorki',
      actionSuspendOperator: 'Ooppireetara dhorki',
      actionReactivate: 'Deebisi',
      actionReactivateOperator: 'Ooppireetara deebisi',
      actionRemove: 'Haqi',
      actionView: 'Ilaali',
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
      subtitle: 'Dubbisa qofa. Ooppireetaroonni buufataa sakatta’iinsa konkolaataa ni gaggeessu.',
      tabDrivers: 'Konkolaachiftoota',
      tabDriversCount: (count) => `Konkolaachiftoota galmaa’an (${count})`,
      tabVehicles: 'Konkolaattota',
      tabVehiclesCount: (count) => `Konkolaattota (${count})`,
      registeredDriversTitle: 'Konkolaachiftoota galmaa’an',
      stationVehiclesTitle: 'Konkolaattota buufataa',
      statDrivers: 'Konkolaachiftoota',
      statVehicles: 'Konkolaattota',
      statPassed: 'Darbeera',
      statPending: 'Eeggachaa Jira',
      statSuspended: 'Dhorkaman',
      searchLabel: 'Konkolaachiftoota fi konkolaattota barbaadi',
      searchShortLabel: 'Barbaadi',
      searchShortPlaceholder: 'Maqaa, Waraqaa Eenyummaa ykn gabatee',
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
      colLicenseStatus: 'Haala hayyamaa',
      colLicenseExpiry: 'Yeroo dhumaa hayyamaa',
      colVehicle: 'Konkolaataa',
      seatsCountLabel: (count) => `Teessoo ${count}`,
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
      actionInspectVehicle: 'Konkolaataa sakatta’i',
      errorSaveFailed: 'Haala konkolaataa olkaa’uun hin milkoofne.',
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
      actionManage: 'Bulchi',
      actionView: 'Ilaali',
      flagsTitle: 'Mallattoolee',
      subtitleEmpty: 'Imalaalee eeyyama malee ka’an',
      subtitleHasFlags: 'Waan uumame galmeessi. Mallattoon jalqabaa galmee odiitii keessatti hafa.',
      emptyTitle: 'Imalli mallatteeffame hin jiru',
      emptyText: 'Yeroo kana keessatti imalli hundi mirkanaa’eera.',
      colDate: 'Guyyaa',
      colDriver: 'Konkolaachisaa',
      colPlate: 'Gabatee',
      toastSaved: 'Sirreeffamni galmee odiitii keessatti olkaa’ameera',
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
      approvalCodeLabel: 'Koodii mirkaneessaa',
      approvalNone: 'Hin kennamne',
      flagReasonLabel: 'Sababa mallattoo',
      btnSaveCorrection: 'Sirreeffama olkaa’i',
      btnEscalateShort: 'Naannootti ergi',
      errorSaveFailed: 'Sirreeffama olkaa’uun hin milkoofne.',
      auditResolvedTitle: 'Sirreeffamni olkaa’ameera',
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
      onlyStationSuffix: (station) => `${station} qofa`,
      reportTypeLabel: 'Gosa gabaasaa',
      reportTypes: {
        departures: 'Imala',
        revenue: 'Galii',
        compliance: 'Hordoffii seeraa',
      },
      kpiFlagged: 'Mallatteeffame',
      errorLoadFailed: 'Gabaasa fe’uun hin milkoofne.',
      errorExportCsv: 'CSV buusuun hin milkoofne.',
      printRange: (from, to) => `Yeroo gabaasaa: ${from} hanga ${to}`,
    },
  },
};

