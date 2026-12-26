import type { OperatorAccount, StationDriver, StationVehicle } from '../types';

export const INITIAL_OPERATORS: OperatorAccount[] = [
  { id: 'op-101', name: 'Abebe Tadesse', email: 'abebe.op@safar.gov.et', phone: '+251911223344', isActive: true },
  { id: 'op-102', name: 'Tigist Alemayehu', email: 'tigist.op@safar.gov.et', phone: '+251922334455', isActive: true },
  {
    id: 'op-103',
    name: 'Dawit Teshome',
    email: 'dawit.op@safar.gov.et',
    phone: '+251933445566',
    isActive: false,
    suspendedReason: 'Shift handover pending review',
  },
];

export const INITIAL_STATION_DRIVERS: StationDriver[] = [
  { id: 'drv-1', name: 'Dawit Bekele', nationalId: 'FIN-8841-2094', licenseNo: 'ETH-DL-90211', plateNo: 'AA-3-48210', tripsCompleted: 28 },
  { id: 'drv-2', name: 'Kebede Alemu', nationalId: 'FIN-3319-7742', licenseNo: 'ETH-DL-44120', plateNo: 'OR-3-19044', tripsCompleted: 41 },
  { id: 'drv-3', name: 'Tola Gemechu', nationalId: 'FIN-5520-1183', licenseNo: 'ETH-DL-77812', plateNo: 'OR-2-77412', tripsCompleted: 15 },
];

export const INITIAL_VEHICLES: StationVehicle[] = [
  {
    id: 'veh-1',
    plateNo: 'AA-3-48210',
    model: 'Toyota Hiace (Minibus)',
    capacity: 15,
    driverName: 'Dawit Bekele',
    capabilityStatus: 'passed',
    lastInspection: '2026-12-18',
  },
  {
    id: 'veh-2',
    plateNo: 'OR-3-19044',
    model: 'Isuzu NPR Bus',
    capacity: 28,
    driverName: 'Kebede Alemu',
    capabilityStatus: 'pending',
    lastInspection: '2026-11-30',
    notes: 'Scheduled for annual brake check',
  },
  {
    id: 'veh-3',
    plateNo: 'OR-2-77412',
    model: 'Yutong Intercity Coach',
    capacity: 45,
    driverName: 'Tola Gemechu',
    capabilityStatus: 'suspended',
    lastInspection: '2026-12-10',
    notes: 'Rear tire wear — replacement required',
  },
];
