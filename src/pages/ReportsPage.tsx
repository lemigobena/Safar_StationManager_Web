import { useEffect, useState } from 'react';
import {
  exportStationReportCsv,
  fetchStationReport,
  type StationReportResponse,
} from '../api/reports.api';
import { useLanguage } from '../i18n/useLanguage';

type RangePreset = '7' | '14' | 'all' | 'custom';

const DEFAULT_END = '2026-12-26';
const DEFAULT_7_START = '2026-12-20';
const DEFAULT_14_START = '2026-12-13';

export function ReportsPage() {
  const { t } = useLanguage();
  const [preset, setPreset] = useState<RangePreset>('7');
  const [fromDate, setFromDate] = useState(DEFAULT_7_START);
  const [toDate, setToDate] = useState(DEFAULT_END);
  const [report, setReport] = useState<StationReportResponse | null>(null);
  const [loadedKey, setLoadedKey] = useState('');
  const [error, setError] = useState('');

  const isRangeInvalid = Boolean(fromDate && toDate && fromDate > toDate);
  const fromParam = preset === 'all' ? undefined : fromDate;
  const toParam = preset === 'all' ? undefined : toDate;
  const requestKey = `${fromParam ?? ''}|${toParam ?? ''}`;
  const loading = !isRangeInvalid && loadedKey !== requestKey;

  useEffect(() => {
    if (isRangeInvalid) {
      return;
    }
    let cancelled = false;
    fetchStationReport(fromParam, toParam)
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
  }, [fromParam, toParam, requestKey, isRangeInvalid]);

  const rows = isRangeInvalid ? [] : report?.rows ?? [];
  const totals = isRangeInvalid || !report
    ? { days: 0, departures: 0, seatsSold: 0, capacity: 0, occupancyRatePct: 0, revenueEtb: 0, flagged: 0, onTimeRatePct: 0 }
    : report.totals;

  const chartRows = [...rows].reverse();
  const maxRevenue = Math.max(...chartRows.map((r) => r.revenueEtb), 1);

  const applyPreset = (next: '7' | '14' | 'all') => {
    setPreset(next);
    if (next === '7') {
      setFromDate(DEFAULT_7_START);
      setToDate(DEFAULT_END);
    } else if (next === '14') {
      setFromDate(DEFAULT_14_START);
      setToDate(DEFAULT_END);
    } else {
      setFromDate('');
      setToDate('');
    }
  };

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
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.reports.title}</h1>
          <p className="page-subtitle">{t.reports.subtitle}</p>
          <p className="print-only print-meta">
            {t.reports.printRange(report?.from ?? fromDate, report?.to ?? toDate)}
          </p>
        </div>
        <div className="action-group no-print">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!canExport}
            onClick={handleExportCsv}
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

      {error && (
        <div className="login-error no-print" role="alert">
          {error}
        </div>
      )}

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
          <div className="kpi-hint">{t.reports.kpiDeparturesHint(totals.days)}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiRevenue}</div>
          <div className="kpi-value">{totals.revenueEtb.toLocaleString()} ETB</div>
          <div className="kpi-hint">{t.reports.kpiRevenueHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiOccupancy}</div>
          <div className="kpi-value">{totals.occupancyRatePct}%</div>
          <div className="kpi-hint">{t.reports.kpiOccupancyHint}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiOnTime}</div>
          <div className="kpi-value">{totals.onTimeRatePct}%</div>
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
              {loading && rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">…</td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    {isRangeInvalid ? t.reports.errorDateRange : t.reports.emptyRange}
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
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
            {rows.length > 0 && (
              <tfoot>
                <tr className="table-total-row">
                  <td>{t.reports.totalLabel}</td>
                  <td className="tabular">{totals.departures}</td>
                  <td className="tabular">
                    {totals.seatsSold} / {totals.capacity}
                  </td>
                  <td className="tabular">{totals.occupancyRatePct}%</td>
                  <td className="tabular">{totals.revenueEtb.toLocaleString()}</td>
                  <td className="tabular">{totals.flagged}</td>
                  <td className="tabular">{totals.onTimeRatePct}%</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}
