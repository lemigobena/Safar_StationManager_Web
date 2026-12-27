import type {
  AuditLogEntry,
  CapabilityStatus,
  OperatorAccount,
  StationDriver,
  StationTrip,
  StationVehicle,
} from '../types';
import { apiRequest } from './client';

export interface OverviewResponse {
  stationId: string;
  stationName: string;
  kpis: {
    departuresToday: number;
    tripQueueCount: number;
    pendingApprovals: number;
    openFlaggedTrips: number;
    resolvedFlaggedTrips: number;
    escalatedFlaggedTrips: number;
    dailyRevenueEtb: number;
    onTimeRatePct: number;
    occupancyRatePct: number;
    operators: { total: number; active: number; suspended: number };
    vehicles: { total: number; passed: number; pending: number; suspended: number };
  };
  flaggedTrips: Array<{
    id: string;
    tripId: string;
    route: string;
    driverName: string;
    plateNo: string;
    departedAt: string;
    resolved: boolean;
    resolutionStatus: 'open' | 'resolved' | 'escalated';
    reason?: string;
  }>;
}

interface BackendOperator {
  id: string;
  name: string;
  email: string;
  phone: string;
  isActive: boolean;
  suspendedReason?: string;
}

interface BackendDriver {
  id: string;
  name: string;
  nationalId: string;
  licenseNo: string;
  licenseExpiry?: string;
  plateNo: string;
  seatCapacity?: number;
  status?: string;
}

interface BackendTrip {
  id: string;
  route: string;
  driverName: string;
  plateNo: string;
  plannedDeparture: string;
  bookedSeats: number;
  capacity: number;
  status: string;
  approvalCode?: string;
  stationId: string;
  isFlagged: boolean;
}

export async function fetchOverview(): Promise<OverviewResponse> {
  return apiRequest<OverviewResponse>('/api/station-managers/overview');
}

export async function fetchOperators(): Promise<OperatorAccount[]> {
  const res = await apiRequest<{ items: BackendOperator[]; total: number }>('/api/station-managers/operators');
  return res.items.map((op) => ({
    id: op.id,
    name: op.name,
    email: op.email,
    phone: op.phone,
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  }));
}

export async function createOperator(input: {
  name: string;
  email: string;
  phone: string;
}): Promise<OperatorAccount> {
  const op = await apiRequest<BackendOperator>('/api/station-managers/operators', {
    method: 'POST',
    body: input,
  });
  return {
    id: op.id,
    name: op.name,
    email: op.email,
    phone: op.phone,
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  };
}

export async function updateOperator(
  id: string,
  input: { isActive?: boolean; suspendedReason?: string },
): Promise<OperatorAccount> {
  const op = await apiRequest<BackendOperator>(`/api/station-managers/operators/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: input,
  });
  return {
    id: op.id,
    name: op.name,
    email: op.email,
    phone: op.phone,
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  };
}

export async function fetchDrivers(): Promise<StationDriver[]> {
  const res = await apiRequest<{ items: BackendDriver[]; total: number }>('/api/drivers');
  return res.items.map((d) => ({
    id: d.id,
    name: d.name,
    nationalId: d.nationalId,
    licenseNo: d.licenseNo,
    plateNo: d.plateNo,
    ...(d.licenseExpiry ? { licenseExpiry: d.licenseExpiry } : {}),
    ...(d.seatCapacity !== undefined ? { seatCapacity: d.seatCapacity } : {}),
    ...(d.status ? { status: d.status } : {}),
  }));
}

export async function fetchTrips(stationId: string): Promise<StationTrip[]> {
  const res = await apiRequest<{ items: BackendTrip[]; total: number }>('/api/trips');
  return res.items
    .filter((t) => t.stationId === stationId)
    .map((t) => ({
      id: t.id,
      route: t.route,
      driverName: t.driverName,
      plateNo: t.plateNo,
      plannedDeparture: t.plannedDeparture,
      bookedSeats: t.bookedSeats,
      capacity: t.capacity,
      status: t.status,
      isFlagged: t.isFlagged,
      ...(t.approvalCode ? { approvalCode: t.approvalCode } : {}),
    }));
}

export async function fetchVehicles(): Promise<StationVehicle[]> {
  const res = await apiRequest<{ items: StationVehicle[]; total: number }>('/api/vehicles');
  return res.items;
}

export async function updateVehicleCapability(
  id: string,
  capabilityStatus: CapabilityStatus,
  notes?: string,
): Promise<StationVehicle> {
  return apiRequest<StationVehicle>(`/api/vehicles/${encodeURIComponent(id)}/capability`, {
    method: 'PATCH',
    body: { capabilityStatus, ...(notes ? { notes } : {}) },
  });
}

export async function fetchAuditLogs(): Promise<AuditLogEntry[]> {
  const res = await apiRequest<{ items: AuditLogEntry[]; total: number }>('/api/station-managers/audit-logs');
  return res.items;
}
