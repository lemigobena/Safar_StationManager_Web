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
  preferredLanguage?: Language;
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
  flagReason?: string;
  correctionNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface StationTrip {
  id: string;
  route: string;
  driverName: string;
  plateNo: string;
  plannedDeparture: string;
  bookedSeats: number;
  capacity: number;
  status: string;
  approvalCode?: string;
  isFlagged: boolean;
}

export interface AuditLogEntry {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  actorId: string;
  actorRole: string;
  channel: string;
  createdAt: string;
}

export interface StationDriver {
  id: string;
  name: string;
  phone?: string;
  nationalId: string;
  licenseNo: string;
  licenseExpiry?: string;
  routePermitExpiry?: string;
  plateNo: string;
  seatCapacity?: number;
  status?: string;
  suspendedReason?: string;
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

export interface RouteTariff {
  id: string;
  stationId: string;
  origin: string;
  destination: string;
  routeName: string;
  stops: number;
  officialFareEtb: number;
  isActive: boolean;
  lastUpdatedAt: string;
  updatedByName: string;
}
