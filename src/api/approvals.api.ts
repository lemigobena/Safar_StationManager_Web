import type { FlaggedDeparture, PendingDeparture } from '../types';

export const INITIAL_FLAGGED: FlaggedDeparture[] = [
  {
    id: 'flg-1',
    tripId: 'TRP-2026-077',
    route: 'Addis Ababa → Ziway',
    driverName: 'Berhanu Tesfaye',
    plateNo: 'AA-3-51209',
    departedAt: '06:40',
    resolved: false,
    resolutionStatus: 'open',
  },
  {
    id: 'flg-2',
    tripId: 'TRP-2026-064',
    route: 'Addis Ababa → Ambo',
    driverName: 'Yonas Desta',
    plateNo: 'OR-3-88310',
    departedAt: 'Yesterday 15:10',
    resolved: true,
    resolutionStatus: 'resolved',
    reasonCode: 'operator_missed',
    correctionNote: 'Post-departure audit logged; driver cautioned.',
    reviewedAt: 'Yesterday 16:05',
    reviewedBy: 'Mekdes Hailu',
  },
];

export const INITIAL_PENDING_DEPARTURES: PendingDeparture[] = [
  {
    id: 'pnd-1',
    tripId: 'TRP-2026-083',
    route: 'Addis Ababa → Hawassa',
    driverName: 'Dawit Bekele',
    plateNo: 'AA-3-48210',
    scheduledAt: '10:30',
    operatorName: 'Abebe Tadesse',
    seatsBooked: 13,
    seatsTotal: 15,
    status: 'pending',
  },
  {
    id: 'pnd-2',
    tripId: 'TRP-2026-085',
    route: 'Addis Ababa → Adama',
    driverName: 'Kebede Alemu',
    plateNo: 'OR-3-19044',
    scheduledAt: '11:15',
    operatorName: 'Tigist Alemayehu',
    seatsBooked: 24,
    seatsTotal: 28,
    status: 'pending',
  },
];
