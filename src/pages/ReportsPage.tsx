import { useEffect, useState } from 'react';
import {
  exportStationReportCsv,
  fetchStationReport,
  type StationReportResponse,
} from '../api/reports.api';
import { useLanguage } from '../i18n/useLanguage';

interface ReportsPageProps {
  stationName: string;
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function defaultDates(): { start: string; end: string } {
  const end = new Date();
  const start = new Date(end);
  start.setDate(start.getDate() - 13);
  return { start: toIsoDate(start), end: toIsoDate(end) };
}

const INITIAL_RANGE = defaultDates();

function formatCompactEtb(amount: number): string {
  if (amount >= 1_000_000) {
    return `ETB ${(amount / 1_000_000).toFixed(1)}M`;
  }
  return `ETB ${amount.toLocaleString()}`;
}

export function ReportsPage({ stationName }: ReportsPageProps) {
  const { t } = useLanguage();
  const [reportType, setReportType] = useState('Departures');
  const [fromDate, setFromDate] = useState(INITIAL_RANGE.start);
  const [toDate, setToDate] = useState(INITIAL_RANGE.end);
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
          setError(err instanceof Error ? err.message : t.reports.errorLoadFailed);
          setLoadedKey(requestKey);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [fromDate, toDate, requestKey, isRangeInvalid, t.reports.errorLoadFailed]);

  const rows = isRangeInvalid ? [] : report?.rows ?? [];
  const totals = isRangeInvalid || !report
    ? { days: 0, departures: 0, seatsSold: 0, capacity: 0, occupancyRatePct: 0, revenueEtb: 0, flagged: 0, onTimeRatePct: 0 }
    : report.totals;

  const canExport = !isRangeInvalid && !loading && rows.length > 0;
  const chartRows = rows.slice().reverse();
  const maxRevenue = Math.max(1, ...chartRows.map((r) => r.revenueEtb));

  const handleExportCsv = async () => {
    setError('');
    try {
      await exportStationReportCsv(fromDate || undefined, toDate || undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.reports.errorExportCsv);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.reports.title}</h1>
          <p className="page-subtitle">{t.reports.onlyStationSuffix(stationName)}</p>
          <p className="print-only">{t.reports.printRange(fromDate, toDate)}</p>
        </div>
        <div className="action-group no-print">
          <button type="button" className="btn btn-outline" disabled={!canExport} onClick={handleExportCsv}>
            {t.reports.exportCsv}
          </button>
          <button type="button" className="btn btn-primary" disabled={!canExport} onClick={() => window.print()}>
            {t.reports.exportPdf}
          </button>
        </div>
      </div>

      {error && <div className="error-box no-print" role="alert">{error}</div>}

      <div className="filters-row no-print">
        <div className="filter-field">
          <label htmlFor="rep-type">{t.reports.reportTypeLabel}</label>
          <select id="rep-type" name="reportType" value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="Departures">{t.reports.reportTypes.departures}</option>
            <option value="Revenue">{t.reports.reportTypes.revenue}</option>
            <option value="Compliance">{t.reports.reportTypes.compliance}</option>
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="rep-from">{t.reports.fromLabel}</label>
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
          <label htmlFor="rep-to">{t.reports.toLabel}</label>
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
          {t.reports.errorDateRange}
        </p>
      )}

      <div className="kpi-grid">
        <div className="card">
          <div className="kpi-label">{t.reports.colDepartures}</div>
          <div className="kpi-value">{totals.departures}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.dashboard.kpiRevenue}</div>
          <div className="kpi-value">{formatCompactEtb(totals.revenueEtb)}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.colOccupancy}</div>
          <div className="kpi-value">{totals.occupancyRatePct}%</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.reports.kpiFlagged}</div>
          <div className="kpi-value">{totals.flagged}</div>
        </div>
      </div>

      {chartRows.length > 0 && (
        <section className="card section-card" style={{ padding: '18px 20px', marginBottom: 20 }}>
          <div style={{ marginBottom: 14 }}>
            <h2 className="section-title">{t.reports.chartTitle}</h2>
            <p className="page-subtitle" style={{ marginTop: 2 }}>{t.reports.chartSubtitle}</p>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 8,
              height: 180,
              overflowX: 'auto',
              paddingBottom: 6,
            }}
            role="img"
            aria-label={t.reports.chartTitle}
          >
            {chartRows.map((row) => {
              const heightPct = Math.max(4, Math.round((row.revenueEtb / maxRevenue) * 100));
              return (
                <div
                  key={row.date}
                  style={{
                    flex: '1 1 0',
                    minWidth: 28,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 6,
                  }}
                  title={`${row.date}: ETB ${row.revenueEtb.toLocaleString()}`}
                >
                  <div
                    style={{
                      width: '100%',
                      maxWidth: 40,
                      height: `${heightPct}%`,
                      background: 'var(--safar-teal, #0f5c53)',
                      borderRadius: '6px 6px 2px 2px',
                    }}
                  />
                  <span className="tabular" style={{ fontSize: 11, color: 'var(--safar-muted)' }}>
                    {row.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.reports.tableTitle}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.reports.colDate}</th>
                <th>{t.reports.colDepartures}</th>
                <th>{t.reports.colSeatsSold}</th>
                <th>{t.reports.colRevenue}</th>
                <th>{t.reports.colFlagged}</th>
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
                    {isRangeInvalid ? t.reports.errorDateRange : t.reports.emptyRange}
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
                  <td>{t.reports.totalLabel}</td>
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
