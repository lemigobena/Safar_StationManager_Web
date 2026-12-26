import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { CapabilityStatus, StationDriver, StationVehicle } from '../types';

type ActiveTab = 'drivers' | 'vehicles';
type CapabilityFilter = 'all' | CapabilityStatus;

interface DriversVehiclesPageProps {
  drivers: StationDriver[];
  vehicles: StationVehicle[];
  onDeleteDriver: (id: string) => void;
  onUpdateVehicleCapability: (id: string, status: CapabilityStatus, notes?: string) => void;
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

function capabilityBadgeClass(status: CapabilityStatus): string {
  if (status === 'passed') return 'badge-approved';
  if (status === 'pending') return 'badge-pending';
  return 'badge-flagged';
}

export function DriversVehiclesPage({
  drivers,
  vehicles,
  onDeleteDriver,
  onUpdateVehicleCapability,
}: DriversVehiclesPageProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ActiveTab>('drivers');
  const [search, setSearch] = useState('');
  const [capabilityFilter, setCapabilityFilter] = useState<CapabilityFilter>('all');

  const [detailTarget, setDetailTarget] = useState<StationDriver | null>(null);
  const [removeTarget, setRemoveTarget] = useState<StationDriver | null>(null);
  const [inspectTarget, setInspectTarget] = useState<StationVehicle | null>(null);
  const [inspectStatus, setInspectStatus] = useState<CapabilityStatus>('passed');
  const [inspectNotes, setInspectNotes] = useState('');
  const [inspectError, setInspectError] = useState('');

  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const removeDialogRef = useRef<HTMLDialogElement>(null);
  const inspectDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (detailTarget && !dialog.open) dialog.showModal();
    if (!detailTarget && dialog.open) dialog.close();
  }, [detailTarget]);

  useEffect(() => {
    const dialog = removeDialogRef.current;
    if (!dialog) return;
    if (removeTarget && !dialog.open) dialog.showModal();
    if (!removeTarget && dialog.open) dialog.close();
  }, [removeTarget]);

  useEffect(() => {
    const dialog = inspectDialogRef.current;
    if (!dialog) return;
    if (inspectTarget && !dialog.open) dialog.showModal();
    if (!inspectTarget && dialog.open) dialog.close();
  }, [inspectTarget]);

  const statusLabel = (status: CapabilityStatus) => {
    if (status === 'passed') return t.drivers.statusPassed;
    if (status === 'pending') return t.drivers.statusPending;
    return t.drivers.statusSuspended;
  };

  const vehicleByPlate = new Map(vehicles.map((v) => [v.plateNo, v]));

  const passedCount = vehicles.filter((v) => v.capabilityStatus === 'passed').length;
  const pendingCount = vehicles.filter((v) => v.capabilityStatus === 'pending').length;
  const suspendedCount = vehicles.filter((v) => v.capabilityStatus === 'suspended').length;

  const query = search.trim().toLowerCase();

  const visibleDrivers = drivers.filter((d) => {
    if (!query) return true;
    return (
      d.name.toLowerCase().includes(query) ||
      d.nationalId.toLowerCase().includes(query) ||
      d.licenseNo.toLowerCase().includes(query) ||
      d.plateNo.toLowerCase().includes(query)
    );
  });

  const visibleVehicles = vehicles.filter((v) => {
    if (capabilityFilter !== 'all' && v.capabilityStatus !== capabilityFilter) return false;
    if (!query) return true;
    return (
      v.plateNo.toLowerCase().includes(query) ||
      v.model.toLowerCase().includes(query) ||
      v.driverName.toLowerCase().includes(query)
    );
  });

  const openInspectModal = (vehicle: StationVehicle) => {
    setInspectTarget(vehicle);
    setInspectStatus(vehicle.capabilityStatus);
    setInspectNotes(vehicle.notes ?? '');
    setInspectError('');
  };

  const handleInspectSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inspectTarget) return;
    const cleanNotes = inspectNotes.trim();
    if (inspectStatus === 'suspended' && !cleanNotes) {
      setInspectError(t.drivers.errorSuspendNote);
      return;
    }
    onUpdateVehicleCapability(inspectTarget.id, inspectStatus, cleanNotes || undefined);
    setInspectTarget(null);
  };

  const handleConfirmRemove = () => {
    if (!removeTarget) return;
    onDeleteDriver(removeTarget.id);
    if (detailTarget?.id === removeTarget.id) setDetailTarget(null);
    setRemoveTarget(null);
  };

  const linkedVehicle = detailTarget ? vehicleByPlate.get(detailTarget.plateNo) : undefined;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.drivers.title}</h1>
          <p className="page-subtitle">{t.drivers.subtitle}</p>
        </div>
      </div>

      <div className="stat-strip">
        <div className="stat-chip">
          <span className="stat-chip-label">{t.drivers.statDrivers}</span>
          <strong className="stat-chip-value tabular">{drivers.length}</strong>
        </div>
        <div className="stat-chip">
          <span className="stat-chip-label">{t.drivers.statVehicles}</span>
          <strong className="stat-chip-value tabular">{vehicles.length}</strong>
        </div>
        <div className="stat-chip stat-chip-active">
          <span className="stat-chip-label">{t.drivers.statPassed}</span>
          <strong className="stat-chip-value tabular">{passedCount}</strong>
        </div>
        <div className="stat-chip stat-chip-pending">
          <span className="stat-chip-label">{t.drivers.statPending}</span>
          <strong className="stat-chip-value tabular">{pendingCount}</strong>
        </div>
        <div className="stat-chip stat-chip-suspended">
          <span className="stat-chip-label">{t.drivers.statSuspended}</span>
          <strong className="stat-chip-value tabular">{suspendedCount}</strong>
        </div>
      </div>

      <div className="card section-card">
        <div className="tabs-bar" role="tablist" aria-label={t.drivers.title}>
          <button
            type="button"
            role="tab"
            id="tab-drivers"
            aria-selected={activeTab === 'drivers'}
            aria-controls="panel-drivers"
            className={`tab-btn${activeTab === 'drivers' ? ' active' : ''}`}
            onClick={() => setActiveTab('drivers')}
          >
            {t.drivers.tabDrivers} <span className="tabular">({drivers.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-vehicles"
            aria-selected={activeTab === 'vehicles'}
            aria-controls="panel-vehicles"
            className={`tab-btn${activeTab === 'vehicles' ? ' active' : ''}`}
            onClick={() => setActiveTab('vehicles')}
          >
            {t.drivers.tabVehicles} <span className="tabular">({vehicles.length})</span>
          </button>
        </div>

        <div className="toolbar">
          <input
            id="dv-search"
            name="driverVehicleSearch"
            type="search"
            className="search-input"
            aria-label={t.drivers.searchLabel}
            placeholder={
              activeTab === 'drivers'
                ? t.drivers.searchDriversPlaceholder
                : t.drivers.searchVehiclesPlaceholder
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {activeTab === 'vehicles' && (
            <div className="filter-pills" role="group" aria-label={t.drivers.colCapability}>
              {(
                [
                  ['all', t.drivers.filterAll],
                  ['passed', t.drivers.statusPassed],
                  ['pending', t.drivers.statusPending],
                  ['suspended', t.drivers.statusSuspended],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`filter-pill${capabilityFilter === key ? ' active' : ''}`}
                  aria-pressed={capabilityFilter === key}
                  onClick={() => setCapabilityFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {activeTab === 'drivers' ? (
          <div
            id="panel-drivers"
            role="tabpanel"
            aria-labelledby="tab-drivers"
            tabIndex={0}
            className="table-wrapper table-embedded"
          >
            <table>
              <thead>
                <tr>
                  <th>{t.drivers.colDriver}</th>
                  <th>{t.drivers.colNationalId}</th>
                  <th>{t.drivers.colLicense}</th>
                  <th>{t.drivers.colPlate}</th>
                  <th>{t.drivers.colCapability}</th>
                  <th>{t.drivers.colTrips}</th>
                  <th className="col-actions">{t.drivers.colActions}</th>
                </tr>
              </thead>
              <tbody>
                {visibleDrivers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-cell">
                      {t.drivers.emptyDrivers}
                    </td>
                  </tr>
                ) : (
                  visibleDrivers.map((d) => {
                    const vehicle = vehicleByPlate.get(d.plateNo);
                    return (
                      <tr key={d.id}>
                        <td>
                          <div className="cell-primary">{d.name}</div>
                        </td>
                        <td className="mono">{d.nationalId}</td>
                        <td className="mono">{d.licenseNo}</td>
                        <td className="mono">{d.plateNo}</td>
                        <td>
                          {vehicle ? (
                            <span className={`badge ${capabilityBadgeClass(vehicle.capabilityStatus)}`}>
                              {statusLabel(vehicle.capabilityStatus)}
                            </span>
                          ) : (
                            <span className="badge badge-departed">{t.drivers.statusUnlinked}</span>
                          )}
                        </td>
                        <td className="tabular">{d.tripsCompleted}</td>
                        <td>
                          <div className="action-group">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline"
                              onClick={() => setDetailTarget(d)}
                            >
                              {t.drivers.actionView}
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-danger"
                              onClick={() => setRemoveTarget(d)}
                            >
                              {t.drivers.actionRemove}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div
            id="panel-vehicles"
            role="tabpanel"
            aria-labelledby="tab-vehicles"
            tabIndex={0}
            className="table-wrapper table-embedded"
          >
            <table>
              <thead>
                <tr>
                  <th>{t.drivers.colPlate}</th>
                  <th>{t.drivers.colModel}</th>
                  <th>{t.drivers.colSeats}</th>
                  <th>{t.drivers.colAssignedDriver}</th>
                  <th>{t.drivers.colLastInspection}</th>
                  <th>{t.drivers.colCapability}</th>
                  <th className="col-actions">{t.drivers.colActions}</th>
                </tr>
              </thead>
              <tbody>
                {visibleVehicles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-cell">
                      {t.drivers.emptyVehicles}
                    </td>
                  </tr>
                ) : (
                  visibleVehicles.map((v) => (
                    <tr key={v.id}>
                      <td className="mono">
                        <div className="cell-primary">{v.plateNo}</div>
                      </td>
                      <td>
                        <div>{v.model}</div>
                        {v.notes && <div className="cell-subtext">{v.notes}</div>}
                      </td>
                      <td className="tabular">{v.capacity}</td>
                      <td>{v.driverName}</td>
                      <td className="tabular">{v.lastInspection}</td>
                      <td>
                        <span className={`badge ${capabilityBadgeClass(v.capabilityStatus)}`}>
                          {statusLabel(v.capabilityStatus)}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          onClick={() => openInspectModal(v)}
                        >
                          {t.drivers.actionInspect}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Driver Detail Modal */}
      <dialog
        ref={detailDialogRef}
        aria-labelledby="drv-detail-title"
        onCancel={(e) => {
          e.preventDefault();
          setDetailTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setDetailTarget(null))}
      >
        {detailTarget && (
          <div>
            <div className="dialog-header">
              <div>
                <h2 id="drv-detail-title" className="dialog-title">{detailTarget.name}</h2>
                <p className="dialog-subtitle">{t.drivers.detailTitle}</p>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label={t.drivers.close}
                onClick={() => setDetailTarget(null)}
              >
                ×
              </button>
            </div>
            <div className="dialog-body">
              <dl className="detail-grid">
                <div className="detail-item">
                  <dt>{t.drivers.colNationalId}</dt>
                  <dd className="mono">{detailTarget.nationalId}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drivers.colLicense}</dt>
                  <dd className="mono">{detailTarget.licenseNo}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drivers.colPlate}</dt>
                  <dd className="mono">{detailTarget.plateNo}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drivers.colTrips}</dt>
                  <dd className="tabular">{detailTarget.tripsCompleted}</dd>
                </div>
                <div className="detail-item">
                  <dt>{t.drivers.detailVehicleStatus}</dt>
                  <dd>
                    {linkedVehicle ? (
                      <span className={`badge ${capabilityBadgeClass(linkedVehicle.capabilityStatus)}`}>
                        {statusLabel(linkedVehicle.capabilityStatus)}
                      </span>
                    ) : (
                      <span className="badge badge-departed">{t.drivers.statusUnlinked}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="dialog-actions">
              {linkedVehicle && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setDetailTarget(null);
                    openInspectModal(linkedVehicle);
                  }}
                >
                  {t.drivers.actionInspect}
                </button>
              )}
              <button type="button" className="btn btn-primary" onClick={() => setDetailTarget(null)}>
                {t.drivers.close}
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* Vehicle Capability Inspection Modal */}
      <dialog
        ref={inspectDialogRef}
        aria-labelledby="veh-inspect-title"
        onCancel={(e) => {
          e.preventDefault();
          setInspectTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setInspectTarget(null))}
      >
        {inspectTarget && (
          <form onSubmit={handleInspectSubmit} noValidate>
            <div className="dialog-header">
              <div>
                <h2 id="veh-inspect-title" className="dialog-title">{t.drivers.inspectTitle}</h2>
                <p className="dialog-subtitle">{t.drivers.inspectSubtitle(inspectTarget.plateNo)}</p>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label={t.drivers.close}
                onClick={() => setInspectTarget(null)}
              >
                ×
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group">
                <label htmlFor="veh-cap-status">{t.drivers.inspectStatusLabel}</label>
                <select
                  id="veh-cap-status"
                  name="capabilityStatus"
                  value={inspectStatus}
                  onChange={(e) => {
                    setInspectStatus(e.target.value as CapabilityStatus);
                    if (inspectError) setInspectError('');
                  }}
                >
                  <option value="passed">{t.drivers.statusPassed}</option>
                  <option value="pending">{t.drivers.statusPending}</option>
                  <option value="suspended">{t.drivers.statusSuspended}</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="veh-cap-notes">{t.drivers.inspectNotesLabel}</label>
                <textarea
                  id="veh-cap-notes"
                  name="inspectionNotes"
                  rows={3}
                  autoComplete="off"
                  placeholder={t.drivers.inspectNotesPlaceholder}
                  aria-invalid={Boolean(inspectError)}
                  aria-describedby={inspectError ? 'veh-cap-err' : undefined}
                  value={inspectNotes}
                  onChange={(e) => {
                    setInspectNotes(e.target.value);
                    if (inspectError) setInspectError('');
                  }}
                />
                {inspectError && (
                  <p id="veh-cap-err" className="field-error" role="alert">
                    {inspectError}
                  </p>
                )}
              </div>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setInspectTarget(null)}>
                {t.drivers.cancel}
              </button>
              <button
                type="submit"
                className={`btn ${inspectStatus === 'suspended' ? 'btn-amber' : 'btn-primary'}`}
              >
                {t.drivers.save}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {/* Remove Driver Confirmation Modal */}
      <dialog
        ref={removeDialogRef}
        aria-labelledby="remove-drv-title"
        onCancel={(e) => {
          e.preventDefault();
          setRemoveTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setRemoveTarget(null))}
      >
        {removeTarget && (
          <div>
            <div className="dialog-header">
              <h2 id="remove-drv-title" className="dialog-title">{t.drivers.removeTitle}</h2>
              <button
                type="button"
                className="dialog-close"
                aria-label={t.drivers.close}
                onClick={() => setRemoveTarget(null)}
              >
                ×
              </button>
            </div>
            <div className="dialog-body">
              <p className="dialog-text">{t.drivers.removeBody(removeTarget.name)}</p>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setRemoveTarget(null)}>
                {t.drivers.cancel}
              </button>
              <button type="button" className="btn btn-danger-solid" onClick={handleConfirmRemove}>
                {t.drivers.confirmRemove}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
