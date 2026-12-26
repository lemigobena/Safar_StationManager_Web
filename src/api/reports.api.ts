import type { DailyStationReport } from '../types';
import { apiRequest, downloadAuthedCsv } from './client';

export interface StationReportResponse {
  stationId: string;
  from: string | null;
  to: string | null;
  totals: {
    days: number;
    departures: number;
    seatsSold: number;
    capacity: number;
    occupancyRatePct: number;
    revenueEtb: number;
    flagged: number;
    onTimeRatePct: number;
  };
  rows: DailyStationReport[];
}

function buildQuery(from?: string, to?: string, format?: 'json' | 'csv'): string {
  const params = new URLSearchParams();
  if (from) params.set('from', from);
  if (to) params.set('to', to);
  if (format) params.set('format', format);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export async function fetchStationReport(from?: string, to?: string): Promise<StationReportResponse> {
  return apiRequest<StationReportResponse>(`/api/reports/station${buildQuery(from, to)}`);
}

export async function exportStationReportCsv(from?: string, to?: string): Promise<void> {
  const fallback = `safar-station-report-${from || 'start'}-to-${to || 'end'}.csv`;
  await downloadAuthedCsv(`/api/reports/station${buildQuery(from, to, 'csv')}`, fallback);
}
