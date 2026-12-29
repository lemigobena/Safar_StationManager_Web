import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { Translations } from '../i18n/translations';
import type { StationTrip } from '../types';

interface DeparturesPageProps {
  trips: StationTrip[];
}

function badgeForTrip(status: string, isFlagged: boolean, t: Translations): { cls: string; label: string } {
  if (isFlagged || status === 'Rejected') return { cls: 'badge-flagged', label: t.tripStatus.flagged };
  if (status === 'Boarding') return { cls: 'badge-boarding', label: t.tripStatus.boarding };
  if (status === 'Approved') return { cls: 'badge-active', label: t.tripStatus.approved };
  if (status === 'Announced') return { cls: 'badge-locked', label: t.tripStatus.pending };
  if (status === 'Departed') return { cls: 'badge-departed', label: t.tripStatus.departed };
  return { cls: 'badge-departed', label: status };
}

export function DeparturesPage({ trips }: DeparturesPageProps) {
  const { t } = useLanguage();
  const [dateFilter, setDateFilter] = useState(() => new Date().toISOString().slice(0, 10));
  const [statusFilter, setStatusFilter] = useState('all');

  const visibleTrips = trips.filter((trip) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'flagged') return trip.isFlagged || trip.status === 'Rejected';
    return trip.status.toLowerCase() === statusFilter;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.departures.title}</h1>
          <p className="page-subtitle">{t.departures.subtitle}</p>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-field">
          <label htmlFor="dep-date">{t.departures.dateLabel}</label>
          <input
            id="dep-date"
            name="departureDate"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="dep-status">{t.departures.statusLabel}</label>
          <select
            id="dep-status"
            name="departureStatus"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">{t.departures.allStatuses}</option>
            <option value="boarding">{t.tripStatus.boarding}</option>
            <option value="approved">{t.tripStatus.approved}</option>
            <option value="announced">{t.tripStatus.pending}</option>
            <option value="departed">{t.tripStatus.departed}</option>
            <option value="flagged">{t.tripStatus.flagged}</option>
          </select>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.departures.tableTitle}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.departures.colTime}</th>
                <th>{t.departures.colPlate}</th>
                <th>{t.departures.colRoute}</th>
                <th>{t.departures.colSeats}</th>
                <th>{t.departures.colApproval}</th>
                <th>{t.departures.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {visibleTrips.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    {t.departures.emptyFiltered}
                  </td>
                </tr>
              ) : (
                visibleTrips.map((trip) => {
                  const badge = badgeForTrip(trip.status, trip.isFlagged, t);
                  return (
                    <tr key={trip.id}>
                      <td className="tabular nowrap">{trip.plannedDeparture}</td>
                      <td className="mono nowrap">{trip.plateNo}</td>
                      <td>{trip.route}</td>
                      <td className="tabular">
                        {trip.bookedSeats}/{trip.capacity}
                      </td>
                      <td className="mono nowrap">{trip.approvalCode ?? '—'}</td>
                      <td>
                        <span className={`badge ${badge.cls}`}>{badge.label}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

