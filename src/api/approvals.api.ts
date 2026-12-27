import type { CorrectionReasonCode, FlaggedDeparture } from '../types';
import { apiRequest } from './client';

export async function fetchFlaggedDepartures(): Promise<FlaggedDeparture[]> {
  const res = await apiRequest<{ items: FlaggedDeparture[]; total: number }>('/api/approvals/flagged');
  return res.items;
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
