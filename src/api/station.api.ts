import type {
  AuditLogEntry,
  CapabilityStatus,
  Language,
  OperatorAccount,
  RouteTariff,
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
  preferredLanguage?: Language;
  isActive: boolean;
  suspendedReason?: string;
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
    preferredLanguage: op.preferredLanguage ?? 'EN',
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  }));
}

export async function createOperator(input: {
  name: string;
  email: string;
  phone: string;
  preferredLanguage?: Language;
  password?: string;
}): Promise<OperatorAccount> {
  const op = await apiRequest<BackendOperator>('/api/station-managers/operators', {
    method: 'POST',
    body: {
      name: input.name,
      email: input.email,
      phone: input.phone,
      ...(input.preferredLanguage ? { preferredLanguage: input.preferredLanguage } : {}),
      ...(input.password ? { password: input.password } : {}),
    },
  });
  return {
    id: op.id,
    name: op.name,
    email: op.email,
    phone: op.phone,
    preferredLanguage: op.preferredLanguage ?? 'EN',
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  };
}

export async function updateOperator(
  id: string,
  input: {
    name?: string;
    phone?: string;
    preferredLanguage?: Language;
    isActive?: boolean;
    suspendedReason?: string;
  },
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
    preferredLanguage: op.preferredLanguage ?? 'EN',
    isActive: op.isActive,
    ...(op.suspendedReason ? { suspendedReason: op.suspendedReason } : {}),
  };
}

export async function resetOperatorPassword(id: string, newPassword: string): Promise<void> {
  await apiRequest<{ id: string; resetAt: string }>(
    `/api/station-managers/operators/${encodeURIComponent(id)}/reset-password`,
    {
      method: 'POST',
      body: { newPassword },
    },
  );
}

export async function removeOperator(id: string): Promise<void> {
  await apiRequest<{ id: string; removed: true }>(
    `/api/station-managers/operators/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
  );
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

export async function fetchTariffs(): Promise<RouteTariff[]> {
  const res = await apiRequest<{ items: RouteTariff[]; total: number }>('/api/station-managers/tariffs');
  return res.items;
}

export async function createTariff(input: {
  destination: string;
  stops: number;
  officialFareEtb: number;
  reason?: string;
}): Promise<RouteTariff> {
  return apiRequest<RouteTariff>('/api/station-managers/tariffs', {
    method: 'POST',
    body: {
      destination: input.destination,
      stops: input.stops,
      officialFareEtb: input.officialFareEtb,
      ...(input.reason ? { reason: input.reason } : {}),
    },
  });
}

export async function updateTariff(
  routeId: string,
  input: {
    officialFareEtb?: number;
    stops?: number;
    isActive?: boolean;
    reason?: string;
  },
): Promise<RouteTariff> {
  return apiRequest<RouteTariff>(`/api/station-managers/tariffs/${encodeURIComponent(routeId)}`, {
    method: 'PATCH',
    body: {
      ...(input.officialFareEtb !== undefined ? { officialFareEtb: input.officialFareEtb } : {}),
      ...(input.stops !== undefined ? { stops: input.stops } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      ...(input.reason ? { reason: input.reason } : {}),
    },
  });
}

export async function changeManagerPassword(
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  await apiRequest<{ id: string; updatedAt: string }>('/api/station-managers/change-password', {
    method: 'POST',
    body: { currentPassword, newPassword },
  });
}
