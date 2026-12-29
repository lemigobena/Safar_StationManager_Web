import { useState } from 'react';
import type { Translations } from '../i18n/translations';
import { useLanguage } from '../i18n/useLanguage';
import type { CapabilityStatus, StationVehicle } from '../types';

interface VehiclesPageProps {
  vehicles: StationVehicle[];
}

function capabilityBadge(t: Translations, status: CapabilityStatus): { cls: string; label: string } {
  if (status === 'passed') return { cls: 'badge-valid', label: t.drivers.statusPassed };
  if (status === 'pending') return { cls: 'badge-locked', label: t.drivers.statusPending };
  return { cls: 'badge-expired', label: t.drivers.statusSuspended };
}

export function VehiclesPage({ vehicles }: VehiclesPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | CapabilityStatus>('all');

  const passedCount = vehicles.filter((v) => v.capabilityStatus === 'passed').length;
  const pendingCount = vehicles.filter((v) => v.capabilityStatus === 'pending').length;
  const suspendedCount = vehicles.filter((v) => v.capabilityStatus === 'suspended').length;

  const query = search.trim().toLowerCase();
  const visibleVehicles = vehicles.filter((v) => {
    if (statusFilter !== 'all' && v.capabilityStatus !== statusFilter) return false;
    if (!query) return true;
    return (
      v.plateNo.toLowerCase().includes(query) ||
      v.model.toLowerCase().includes(query) ||
      v.driverName.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.nav.vehicles}</h1>
          <p className="page-subtitle">{t.drivers.subtitle}</p>
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(140px, 1fr))' }}>
        <div className="card">
          <div className="kpi-label">{t.drivers.statPassed}</div>
          <div className="kpi-value">{passedCount}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.drivers.statPending}</div>
          <div className="kpi-value">{pendingCount}</div>
        </div>
        <div className="card">
          <div className="kpi-label">{t.drivers.statSuspended}</div>
          <div className="kpi-value">{suspendedCount}</div>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-field search-field">
          <label htmlFor="veh-search">{t.drivers.searchShortLabel}</label>
          <input
            id="veh-search"
            name="vehicleSearch"
            type="search"
            placeholder={t.drivers.searchVehiclesPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label htmlFor="veh-status-filter">{t.drivers.colCapability}</label>
          <select
            id="veh-status-filter"
            name="vehicleStatusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | CapabilityStatus)}
          >
            <option value="all">{t.drivers.filterAll}</option>
            <option value="passed">{t.drivers.statusPassed}</option>
            <option value="pending">{t.drivers.statusPending}</option>
            <option value="suspended">{t.drivers.statusSuspended}</option>
          </select>
        </div>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.drivers.stationVehiclesTitle}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.drivers.colPlate}</th>
                <th>{t.drivers.colModel}</th>
                <th>{t.drivers.colSeats}</th>
                <th>{t.drivers.colAssignedDriver}</th>
                <th>{t.drivers.colLastInspection}</th>
                <th>{t.drivers.colCapability}</th>
              </tr>
            </thead>
            <tbody>
              {visibleVehicles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    {t.drivers.emptyVehicles}
                  </td>
                </tr>
              ) : (
                visibleVehicles.map((v) => {
                  const badge = capabilityBadge(t, v.capabilityStatus);
                  return (
                    <tr key={v.id}>
                      <td className="mono nowrap cell-primary">{v.plateNo}</td>
                      <td>
                        <div>{v.model}</div>
                        {v.notes && <div className="cell-subtext">{v.notes}</div>}
                      </td>
                      <td className="tabular">{v.capacity}</td>
                      <td>{v.driverName}</td>
                      <td className="tabular nowrap">{v.lastInspection}</td>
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
