import type { DailyStationReport } from '../types';

export const STATION_ANALYTICS = {
  departuresToday: 24,
  flaggedCount: 1,
  dailyRevenueEtb: 184500,
  onTimeRatePct: 91,
};

export const DAILY_STATION_REPORTS: DailyStationReport[] = [
  { date: '2026-12-26', departures: 24, seatsSold: 412, capacity: 460, revenueEtb: 184500, flagged: 1, onTimeRatePct: 91 },
  { date: '2026-12-25', departures: 22, seatsSold: 380, capacity: 430, revenueEtb: 169200, flagged: 0, onTimeRatePct: 94 },
  { date: '2026-12-24', departures: 26, seatsSold: 455, capacity: 495, revenueEtb: 204800, flagged: 1, onTimeRatePct: 88 },
  { date: '2026-12-23', departures: 23, seatsSold: 392, capacity: 445, revenueEtb: 175600, flagged: 0, onTimeRatePct: 92 },
  { date: '2026-12-22', departures: 21, seatsSold: 356, capacity: 410, revenueEtb: 158900, flagged: 0, onTimeRatePct: 95 },
  { date: '2026-12-21', departures: 25, seatsSold: 428, capacity: 475, revenueEtb: 191300, flagged: 2, onTimeRatePct: 86 },
  { date: '2026-12-20', departures: 24, seatsSold: 405, capacity: 455, revenueEtb: 181100, flagged: 0, onTimeRatePct: 93 },
  { date: '2026-12-19', departures: 20, seatsSold: 334, capacity: 395, revenueEtb: 149400, flagged: 1, onTimeRatePct: 90 },
  { date: '2026-12-18', departures: 22, seatsSold: 368, capacity: 425, revenueEtb: 164700, flagged: 0, onTimeRatePct: 92 },
  { date: '2026-12-17', departures: 23, seatsSold: 389, capacity: 440, revenueEtb: 173200, flagged: 0, onTimeRatePct: 91 },
  { date: '2026-12-16', departures: 19, seatsSold: 318, capacity: 375, revenueEtb: 142500, flagged: 1, onTimeRatePct: 89 },
  { date: '2026-12-15', departures: 21, seatsSold: 349, capacity: 405, revenueEtb: 155800, flagged: 0, onTimeRatePct: 94 },
  { date: '2026-12-14', departures: 25, seatsSold: 432, capacity: 480, revenueEtb: 193600, flagged: 0, onTimeRatePct: 93 },
  { date: '2026-12-13', departures: 22, seatsSold: 371, capacity: 425, revenueEtb: 166300, flagged: 1, onTimeRatePct: 88 },
];
