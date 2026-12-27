import { useEffect, useState } from 'react';
import {
  exportStationReportCsv,
  fetchStationReport,
  type StationReportResponse,
} from '../api/reports.api';

interface ReportsPageProps {
  stationName: string;
}

const DEFAULT_END = '2026-12-26';
const DEFAULT_START = '2026-12-13';

function formatCompactEtb(amount: number): string {
  if (amount >= 1_000_000) {
    return `ETB ${(amount / 1_000_000).toFixed(1)}M`;
  }
  return `ETB ${amount.toLocaleString()}`;
}

export function ReportsPage({ stationName }: ReportsPageProps) {
  const [reportType, setReportType] = useState('Departures');
  const [fromDate, setFromDate] = useState(DEFAULT_START);
  const [toDate, setToDate] = useState(DEFAULT_END);
  const [report, setReport] = useState<StationReportResponse | null>(null);
  const [loadedKey, setLoadedKey] = useState('');
  const [error, setError] = useState('');

  const isRangeInvalid = Boolean(fromDate && toDate && fromDate > toDate);
  const requestKey = `${fromDate}|${toDate}`;
  const loading = !isRangeInvalid && loadedKey !== requestKey;

  useEffect(() => {
    if (isRangeInvalid) return;
    let cancelled = false;
    fetchStationReport(fromDate || undefined, toDate || undefined)
      .then((data) => {
        if (!cancelled) {
          setError('');
          setReport(data);
          setLoadedKey(requestKey);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load reports.');
          setLoadedKey(requestKey);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [fromDate, toDate, requestKey, isRangeInvalid]);

  const rows = isRangeInvalid ? [] : report?.rows ?? [];
  const totals = isRangeInvalid || !report
    ? { days: 0, departures: 0, seatsSold: 0, capacity: 0, occupancyRatePct: 0, revenueEtb: 0, flagged: 0, onTimeRatePct: 0 }
    : report.totals;

  const canExport = !isRangeInvalid && !loading && rows.length > 0;

  const handleExportCsv = async () => {
    setError('');
    try {
      await exportStationReportCsv(fromDate || undefined, toDate || undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'CSV export failed.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station reports</h1>
          <p className="page-subtitle">{stationName} only</p>
          <p className="print-only">
            {fromDate} – {toDate}
          </p>
        </div>
        <div className="action-group no-print">
          <button type="button" className="btn btn-outline" disabled={!canExport} onClick={handleExportCsv}>
            Export CSV
          </button>
          <button type="button" className="btn btn-primary" disabled={!canExport} onClick={() => window.print()}>
            Export PDF
          </button>
        </div>
      </div>

      {error && (
        <div className="error-box no-print" role="alert">
          {error}
        </div>
      )}

      <div className="filters-row no-print">
        <div className="filter-field">
          <label htmlFor="rep-type">Report type</label>
          <select id="rep-type" name="reportType" value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="Departures">Departures</option>
            <option value="Revenue">Revenue</option>
            <option value="Compliance">Compliance</option>
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="rep-from">From</label>
          <input
            id="rep-from"
            name="fromDate"
            type="date"
            value={fromDate}
            aria-invalid={isRangeInvalid}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="rep-to">To</label>
          <input
            id="rep-to"
            name="toDate"
            type="date"
            value={toDate}
            aria-invalid={isRangeInvalid}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
      </div>

      {isRangeInvalid && (
        <p className="field-error no-print" role="alert" style={{ marginBottom: 14 }}>
          Start date cannot be later than end date.
        </p>
      )}

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">Departures</div>
          <div className="kpi-value">{totals.departures}</div>
        </div>
        <div className="card">
          <div className="kpi-label">Revenue</div>
          <div className="kpi-value">{formatCompactEtb(totals.revenueEtb)}</div>
        </div>
        <div className="card">
          <div className="kpi-label">Occupancy</div>
          <div className="kpi-value">{totals.occupancyRatePct}%</div>
        </div>
        <div className="card">
          <div className="kpi-label">Flagged</div>
          <div className="kpi-value">{totals.flagged}</div>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Daily summary</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Departures</th>
                <th>Seats sold</th>
                <th>Revenue (ETB)</th>
                <th>Flagged</th>
              </tr>
            </thead>
            <tbody>
              {loading && rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">…</td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    {isRangeInvalid
                      ? 'Start date cannot be later than end date.'
                      : 'No report records found for this date range.'}
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.date}>
                    <td className="tabular nowrap">{row.date}</td>
                    <td className="tabular">{row.departures}</td>
                    <td className="tabular">{row.seatsSold}</td>
                    <td className="tabular">{row.revenueEtb.toLocaleString()}</td>
                    <td className="tabular">{row.flagged}</td>
                  </tr>
                ))
              )}
            </tbody>
            {rows.length > 0 && (
              <tfoot>
                <tr className="table-total-row">
                  <td>Total</td>
                  <td className="tabular">{totals.departures}</td>
                  <td className="tabular">{totals.seatsSold}</td>
                  <td className="tabular">{totals.revenueEtb.toLocaleString()}</td>
                  <td className="tabular">{totals.flagged}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}
