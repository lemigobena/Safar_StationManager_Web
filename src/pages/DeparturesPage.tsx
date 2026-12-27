import { useState } from 'react';
import type { StationTrip } from '../types';

interface DeparturesPageProps {
  trips: StationTrip[];
}

function badgeForTrip(status: string, isFlagged: boolean): { cls: string; label: string } {
  if (isFlagged || status === 'Rejected') return { cls: 'badge-flagged', label: 'Flagged' };
  if (status === 'Boarding') return { cls: 'badge-boarding', label: 'Boarding' };
  if (status === 'Approved') return { cls: 'badge-active', label: 'Approved' };
  if (status === 'Announced') return { cls: 'badge-locked', label: 'Pending' };
  return { cls: 'badge-departed', label: status };
}

export function DeparturesPage({ trips }: DeparturesPageProps) {
  const [dateFilter, setDateFilter] = useState('2026-12-27');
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
          <h1 className="page-title">Departures</h1>
          <p className="page-subtitle">Read only. Station operators approve departures.</p>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-field">
          <label htmlFor="dep-date">Date</label>
          <input
            id="dep-date"
            name="departureDate"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="dep-status">Status</label>
          <select
            id="dep-status"
            name="departureStatus"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="boarding">Boarding</option>
            <option value="approved">Approved</option>
            <option value="announced">Pending</option>
            <option value="departed">Departed</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">Departure records</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Plate</th>
                <th>Route</th>
                <th>Seats</th>
                <th>Approval</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleTrips.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    No departure records match the selected status.
                  </td>
                </tr>
              ) : (
                visibleTrips.map((trip) => {
                  const badge = badgeForTrip(trip.status, trip.isFlagged);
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

