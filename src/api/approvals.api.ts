import type { CorrectionReasonCode, FlaggedDeparture, PendingDeparture } from '../types';
import { apiRequest } from './client';

interface BackendTrip {
  id: string;
  route: string;
  driverName: string;
  plateNo: string;
  plannedDeparture: string;
  bookedSeats: number;
  capacity: number;
  status: string;
  stationId: string;
  isFlagged: boolean;
}

export async function fetchFlaggedDepartures(): Promise<FlaggedDeparture[]> {
  const res = await apiRequest<{ items: FlaggedDeparture[]; total: number }>('/api/approvals/flagged');
  return res.items;
}

export async function fetchPendingDepartures(stationId: string): Promise<PendingDeparture[]> {
  const res = await apiRequest<{ items: BackendTrip[]; total: number }>('/api/trips');
  return res.items
    .filter((trip) => trip.stationId === stationId && !trip.isFlagged && (trip.status === 'Announced' || trip.status === 'Approved' || trip.status === 'Boarding'))
    .map((trip) => ({
      id: trip.id,
      tripId: trip.id,
      route: trip.route,
      driverName: trip.driverName,
      plateNo: trip.plateNo,
      scheduledAt: trip.plannedDeparture,
      operatorName: 'Station Desk',
      seatsBooked: trip.bookedSeats,
      seatsTotal: trip.capacity,
      status: trip.status === 'Announced' ? 'pending' : 'approved',
    }));
}

export async function submitFlagCorrection(
  tripId: string,
  input: {
    outcome: 'resolved' | 'escalated';
    reasonCode: CorrectionReasonCode;
    note: string;
  },
): Promise<{
  id: string;
  tripId: string;
  outcome: 'resolved' | 'escalated';
  reasonCode: CorrectionReasonCode;
  note: string;
  reviewedByName: string;
  reviewedAt: string;
}> {
  return apiRequest(`/api/approvals/${encodeURIComponent(tripId)}/correct`, {
    method: 'POST',
    body: input,
  });
}
