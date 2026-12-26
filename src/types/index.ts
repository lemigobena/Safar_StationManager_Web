export type Language = 'EN' | 'AM' | 'AO';

export interface StationManagerUser {
  id: string;
  name: string;
  station: string;
  stationId: string;
  email: string;
  role: 'STATION_MANAGER';
}

export interface OperatorAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  isActive: boolean;
  suspendedReason?: string;
}

export type FlagResolution = 'open' | 'resolved' | 'escalated';

export type CorrectionReasonCode =
  | 'sync_delay'
  | 'emergency'
  | 'operator_missed'
  | 'unauthorized'
  | 'other';

export interface FlaggedDeparture {
  id: string;
  tripId: string;
  route: string;
  driverName: string;
  plateNo: string;
  departedAt: string;
  resolved: boolean;
  resolutionStatus?: FlagResolution;
  reasonCode?: CorrectionReasonCode;
  correctionNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface PendingDeparture {
  id: string;
  tripId: string;
  route: string;
  driverName: string;
  plateNo: string;
  scheduledAt: string;
  operatorName: string;
  seatsBooked: number;
  seatsTotal: number;
  status: 'pending' | 'approved';
  approvedAt?: string;
}

export interface StationDriver {
  id: string;
  name: string;
  nationalId: string;
  licenseNo: string;
  plateNo: string;
  tripsCompleted: number;
}

export type CapabilityStatus = 'passed' | 'pending' | 'suspended';

export interface StationVehicle {
  id: string;
  plateNo: string;
  model: string;
  capacity: number;
  driverName: string;
  capabilityStatus: CapabilityStatus;
  lastInspection: string;
  notes?: string;
}

export interface DailyStationReport {
  date: string;
  departures: number;
  seatsSold: number;
  capacity: number;
  revenueEtb: number;
  flagged: number;
  onTimeRatePct: number;
}
