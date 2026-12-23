export type Language = 'EN' | 'AM' | 'AO';

export interface StationManagerUser {
  id: string;
  name: string;
  station: string;
  email: string;
}

export interface OperatorAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  isActive: boolean;
  suspendedReason?: string;
}

export interface FlaggedDeparture {
  id: string;
  tripId: string;
  route: string;
  driverName: string;
  plateNo: string;
  departedAt: string;
  resolved: boolean;
  correctionNote?: string;
}

export interface StationDriver {
  id: string;
  name: string;
  nationalId: string;
  licenseNo: string;
  plateNo: string;
  tripsCompleted: number;
}
