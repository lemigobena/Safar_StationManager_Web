import type { FlaggedDeparture } from '../types';

export const INITIAL_FLAGGED: FlaggedDeparture[] = [
  {
    id: 'flg-1',
    tripId: 'TRP-2026-077',
    route: 'Addis Ababa → Ziway',
    driverName: 'Berhanu Tesfaye',
    plateNo: 'AA-3-51209',
    departedAt: '06:40',
    resolved: false,
  },
  {
    id: 'flg-2',
    tripId: 'TRP-2026-064',
    route: 'Addis Ababa → Ambo',
    driverName: 'Yonas Desta',
    plateNo: 'OR-3-88310',
    departedAt: 'Yesterday 15:10',
    resolved: true,
    correctionNote: 'Post-departure audit logged; driver cautioned.',
  },
];
