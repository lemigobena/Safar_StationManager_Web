import { useState } from 'react';
import { DAILY_STATION_REPORTS } from '../api/reports.api';
import { useLanguage } from '../i18n/useLanguage';
import type { DailyStationReport } from '../types';

type RangePreset = '7' | '14' | 'all' | 'custom';

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

function downloadCsv(rows: DailyStationReport[], from: string, to: string) {
  const headers = [
    'Date',
    'Departures',
    'Seats Sold',
    'Capacity',
    'Occupancy (%)',
    'Revenue (ETB)',
    'Flagged',
    'On-Time Rate (%)',
  ];
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => {
      const occ = r.capacity > 0 ? Math.round((r.seatsSold / r.capacity) * 100) : 0;
      return [
        r.date,
        r.departures,
        r.seatsSold,
        r.capacity,
        occ,
        r.revenueEtb,
        r.flagged,
        r.onTimeRatePct,
      ]
        .map(escapeCsvCell)
        .join(',');
    }),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `safar-station-report-${from || 'start'}-to-${to || 'end'}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const LATEST_DATE = DAILY_STATION_REPORTS[0]?.date ?? '2026-12-26';
const DEFAULT_7_START = DAILY_STATION_REPORTS[Math.min(6, DAILY_STATION_REPORTS.length - 1)]?.date ?? LATEST_DATE;
const EARLIEST_DATE = DAILY_STATION_REPORTS[DAILY_STATION_REPORTS.length - 1]?.date ?? LATEST_DATE;

export function ReportsPage() {
  const { t } = useLanguage();
  const [preset, setPreset] = useState<RangePreset>('7');
  const [fromDate, setFromDate] = useState(DEFAULT_7_START);
  const [toDate, setToDate] = useState(LATEST_DATE);

  const isRangeInvalid = Boolean(fromDate && toDate && fromDate > toDate);

  const filtered = isRangeInvalid
    ? []
    : DAILY_STATION_REPORTS.filter((row) => {
        if (fromDate && row.date < fromDate) return false;
        if (toDate && row.date > toDate) return false;
        return true;
      });

  const totals = filtered.reduce(
    (acc, r) => ({
      departures: acc.departures + r.departures,
      seatsSold: acc.seatsSold + r.seatsSold,
      capacity: acc.capacity + r.capacity,
      revenueEtb: acc.revenueEtb + r.revenueEtb,
      flagged: acc.flagged + r.flagged,
      onTimeSum: acc.onTimeSum + r.onTimeRatePct,
    }),
    { departures: 0, seatsSold: 0, capacity: 0, revenueEtb: 0, flagged: 0, onTimeSum: 0 },
  );

  const avgOccupancy = totals.capacity > 0 ? Math.round((totals.seatsSold / totals.capacity) * 100) : 0;
  const avgOnTime = filtered.length > 0 ? Math.round(totals.onTimeSum / filtered.length) : 0;

  const chartRows = [...filtered].reverse();
  const maxRevenue = Math.max(...chartRows.map((r) => r.revenueEtb), 1);

  const applyPreset = (next: '7' | '14' | 'all') => {
    setPreset(next);
    setToDate(LATEST_DATE);
    if (next === '7') {
      setFromDate(DEFAULT_7_START);
    } else {
      setFromDate(EARLIEST_DATE);
    }
  };

  const canExport = !isRangeInvalid && filtered.length > 0;

  return (
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.reports.title}</h1>
          <p className="page-subtitle">{t.reports.subtitle}</p>
          <p className="print-only print-meta">{t.reports.printRange(fromDate, toDate)}</p>
        </div>
        <div className="action-group no-print">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!canExport}
            onClick={() => downloadCsv(filtered, fromDate, toDate)}
          >
            {t.reports.exportCsv}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!canExport}
            onClick={() => window.print()}
          >
            {t.reports.exportPdf}
          </button>
        </div>
      </div>

      <div className="card report-controls no-print">
        <div className="filter-pills" role="group" aria-label={t.reports.title}>
          <button
            type="button"
            className={`filter-pill${preset === '7' ? ' active' : ''}`}
            aria-pressed={preset === '7'}
            onClick={() => applyPreset('7')}
          >
            {t.reports.preset7}
          </button>
          <button
            type="button"
            className={`filter-pill${preset === '14' ? ' active' : ''}`}
            aria-pressed={preset === '14'}
            onClick={() => applyPreset('14')}
          >
            {t.reports.preset14}
          </button>
          <button
            type="button"
            className={`filter-pill${preset === 'all' ? ' active' : ''}`}
            aria-pressed={preset === 'all'}
            onClick={() => applyPreset('all')}
          >
            {t.reports.presetAll}
          </button>
        </div>

        <div className="date-inputs">
          <div className="date-field">
            <label htmlFor="rep-from">{t.reports.fromLabel}</label>
            <input
              id="rep-from"
              name="fromDate"
              type="date"
              value={fromDate}
              aria-invalid={isRangeInvalid}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPreset('custom');
              }}
            />
          </div>
          <div className="date-field">
            <label htmlFor="rep-to">{t.reports.toLabel}</label>
            <input
              id="rep-to"
              name="toDate"
              type="date"
              value={toDate}
              aria-invalid={isRangeInvalid}
              onChange={(e) => {
                setToDate(e.target.value);
                setPreset('custom');
              }}
            />
          </div>
        </div>

        {isRangeInvalid && (
          <p className="field-error" role="alert" style={{ width: '100%' }}>
            {t.reports.errorDateRange}
          </p>
        )}
      </div>

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">{t.reports.kpiDepartures}</div>
          <div className="kpi-value">{totals.departures}</div>
          <div className="kpi-hint">{t.reports.kpiDeparturesHint(filtered.length)}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiRevenue}</div>
          <div className="kpi-value">{totals.revenueEtb.toLocaleString()} ETB</div>
          <div className="kpi-hint">{t.reports.kpiRevenueHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiOccupancy}</div>
          <div className="kpi-value">{avgOccupancy}%</div>
          <div className="kpi-hint">{t.reports.kpiOccupancyHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiOnTime}</div>
          <div className="kpi-value">{avgOnTime}%</div>
          <div className="kpi-hint">{t.reports.kpiOnTimeHint}</div>
        </div>
      </div>

      {chartRows.length > 0 && (
        <section className="card chart-card">
          <div className="chart-header">
            <h2 className="section-title">{t.reports.chartTitle}</h2>
            <p className="section-subtitle">{t.reports.chartSubtitle}</p>
          </div>
          <div className="chart-scroll">
            <div className="chart-grid" role="img" aria-label={t.reports.chartTitle}>
              {chartRows.map((row) => {
                const heightPct = Math.max(8, Math.round((row.revenueEtb / maxRevenue) * 100));
                const shortK = `${(row.revenueEtb / 1000).toFixed(0)}k`;
                return (
                  <div
                    key={row.date}
                    className="chart-col"
                    title={`${row.date}: ${row.revenueEtb.toLocaleString()} ETB`}
                  >
                    <span className="chart-value tabular">{shortK}</span>
                    <div className="chart-bar-wrap">
                      <div className="chart-bar" style={{ height: `${heightPct}%` }} />
                    </div>
                    <span className="chart-date tabular">{row.date.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2 className="section-title">{t.reports.tableTitle}</h2>
            <p className="section-subtitle">{t.reports.tableSubtitle}</p>
          </div>
        </div>
        <div tabIndex={0} role="region" aria-label={t.reports.tableTitle} className="table-wrapper table-embedded">
          <table>
            <thead>
              <tr>
                <th>{t.reports.colDate}</th>
                <th>{t.reports.colDepartures}</th>
                <th>{t.reports.colSeatsSold}</th>
                <th>{t.reports.colOccupancy}</th>
                <th>{t.reports.colRevenue}</th>
                <th>{t.reports.colFlagged}</th>
                <th>{t.reports.colOnTime}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    {isRangeInvalid ? t.reports.errorDateRange : t.reports.emptyRange}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const occ = row.capacity > 0 ? Math.round((row.seatsSold / row.capacity) * 100) : 0;
                  return (
                    <tr key={row.date}>
                      <td className="mono nowrap">{row.date}</td>
                      <td className="tabular">{row.departures}</td>
                      <td className="tabular">
                        {row.seatsSold} / {row.capacity}
                      </td>
                      <td className="tabular">{occ}%</td>
                      <td className="tabular cell-primary">{row.revenueEtb.toLocaleString()}</td>
                      <td>
                        <span className={`badge ${row.flagged > 0 ? 'badge-flagged' : 'badge-approved'}`}>
                          {row.flagged}
                        </span>
                      </td>
                      <td className="tabular">{row.onTimeRatePct}%</td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {filtered.length > 0 && (
              <tfoot>
                <tr className="table-total-row">
                  <td>{t.reports.totalLabel}</td>
                  <td className="tabular">{totals.departures}</td>
                  <td className="tabular">
                    {totals.seatsSold} / {totals.capacity}
                  </td>
                  <td className="tabular">{avgOccupancy}%</td>
                  <td className="tabular">{totals.revenueEtb.toLocaleString()}</td>
                  <td className="tabular">{totals.flagged}</td>
                  <td className="tabular">{avgOnTime}%</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}
