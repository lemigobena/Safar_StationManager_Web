import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import type { CapabilityStatus, StationDriver, StationVehicle } from '../types';

type ActiveTab = 'drivers' | 'vehicles';

interface DriversVehiclesPageProps {
  drivers: StationDriver[];
  vehicles: StationVehicle[];
  onUpdateVehicleCapability: (id: string, status: CapabilityStatus, notes?: string) => Promise<void>;
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

function maskNid(nid: string): string {
  const digits = nid.slice(-4);
  return `•••• ${digits}`;
}

function licenseBadge(status?: string): { cls: string; label: string } {
  if (status === 'License Expired') return { cls: 'badge-expired', label: 'Expired' };
  if (status === 'Suspended') return { cls: 'badge-flagged', label: 'Suspended' };
  return { cls: 'badge-valid', label: 'Valid' };
}

function capabilityBadge(status: CapabilityStatus): { cls: string; label: string } {
  if (status === 'passed') return { cls: 'badge-valid', label: 'Passed' };
  if (status === 'pending') return { cls: 'badge-locked', label: 'Pending' };
  return { cls: 'badge-expired', label: 'Suspended' };
}

export function DriversVehiclesPage({
  drivers,
  vehicles,
  onUpdateVehicleCapability,
}: DriversVehiclesPageProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('drivers');
  const [search, setSearch] = useState('');
  const [detailTarget, setDetailTarget] = useState<StationDriver | null>(null);

  const [inspectTarget, setInspectTarget] = useState<StationVehicle | null>(null);
  const [inspectStatus, setInspectStatus] = useState<CapabilityStatus>('passed');
  const [inspectNotes, setInspectNotes] = useState('');
  const [inspectError, setInspectError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const inspectDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (detailTarget && !dialog.open) dialog.showModal();
    if (!detailTarget && dialog.open) dialog.close();
  }, [detailTarget]);

  useEffect(() => {
    const dialog = inspectDialogRef.current;
    if (!dialog) return;
    if (inspectTarget && !dialog.open) dialog.showModal();
    if (!inspectTarget && dialog.open) dialog.close();
  }, [inspectTarget]);

  const vehicleByPlate = new Map(vehicles.map((v) => [v.plateNo, v]));
  const query = search.trim().toLowerCase();

  const visibleDrivers = drivers.filter((d) => {
    if (!query) return true;
    return (
      d.name.toLowerCase().includes(query) ||
      d.nationalId.toLowerCase().includes(query) ||
      d.plateNo.toLowerCase().includes(query)
    );
  });

  const visibleVehicles = vehicles.filter((v) => {
    if (!query) return true;
    return (
      v.plateNo.toLowerCase().includes(query) ||
      v.model.toLowerCase().includes(query) ||
      v.driverName.toLowerCase().includes(query)
    );
  });

  const openInspectModal = (vehicle: StationVehicle) => {
    setDetailTarget(null);
    setInspectTarget(vehicle);
    setInspectStatus(vehicle.capabilityStatus);
    setInspectNotes(vehicle.notes ?? '');
    setInspectError('');
  };

  const handleInspectSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inspectTarget) return;
    const cleanNotes = inspectNotes.trim();
    if (inspectStatus === 'suspended' && !cleanNotes) {
      setInspectError('Enter a reason before suspending a vehicle.');
      return;
    }
    setSubmitting(true);
    try {
      await onUpdateVehicleCapability(inspectTarget.id, inspectStatus, cleanNotes || undefined);
      setInspectTarget(null);
    } catch (err) {
      setInspectError(err instanceof Error ? err.message : 'Failed to save vehicle status.');
    } finally {
      setSubmitting(false);
    }
  };

  const linkedVehicle = detailTarget ? vehicleByPlate.get(detailTarget.plateNo) : undefined;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Drivers &amp; vehicles</h1>
          <p className="page-subtitle">
            Station operators register drivers. You can review records and vehicle capability.
          </p>
        </div>
      </div>

      <div className="tabs-bar" role="tablist" aria-label="Drivers and vehicles">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'drivers'}
          className={`tab-btn${activeTab === 'drivers' ? ' active' : ''}`}
          onClick={() => setActiveTab('drivers')}
        >
          Registered drivers ({drivers.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'vehicles'}
          className={`tab-btn${activeTab === 'vehicles' ? ' active' : ''}`}
          onClick={() => setActiveTab('vehicles')}
        >
          Vehicles ({vehicles.length})
        </button>
      </div>

      <div className="filters-row">
        <div className="filter-field search-field">
          <label htmlFor="dv-search">Search</label>
          <input
            id="dv-search"
            name="driverVehicleSearch"
            type="search"
            placeholder="Name, National ID or plate"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {activeTab === 'drivers' ? (
        <section className="card section-card">
          <div className="section-card-head">
            <h2 className="section-title">Registered drivers</h2>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>National ID</th>
                  <th>Plate</th>
                  <th>Seats</th>
                  <th>Licence</th>
                  <th className="col-actions" />
                </tr>
              </thead>
              <tbody>
                {visibleDrivers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="empty-cell">
                      No drivers match your search.
                    </td>
                  </tr>
                ) : (
                  visibleDrivers.map((d) => {
                    const badge = licenseBadge(d.status);
                    return (
                      <tr key={d.id}>
                        <td className="cell-primary">{d.name}</td>
                        <td className="mono nowrap">{maskNid(d.nationalId)}</td>
                        <td className="mono nowrap">{d.plateNo}</td>
                        <td className="tabular">{d.seatCapacity ?? linkedVehicle?.capacity ?? '—'}</td>
                        <td>
                          <span className={`badge ${badge.cls}`}>{badge.label}</span>
                        </td>
                        <td className="col-actions">
                          <button type="button" className="btn-link" onClick={() => setDetailTarget(d)}>
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="card section-card">
          <div className="section-card-head">
            <h2 className="section-title">Station vehicles</h2>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Plate</th>
                  <th>Model</th>
                  <th>Seats</th>
                  <th>Driver</th>
                  <th>Last inspection</th>
                  <th>Capability</th>
                  <th className="col-actions" />
                </tr>
              </thead>
              <tbody>
                {visibleVehicles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-cell">
                      No vehicles match your search.
                    </td>
                  </tr>
                ) : (
                  visibleVehicles.map((v) => {
                    const badge = capabilityBadge(v.capabilityStatus);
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
                        <td className="col-actions">
                          <button type="button" className="btn-link" onClick={() => openInspectModal(v)}>
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Driver Detail Slide-over Drawer — exact Figma layout */}
      <dialog
        ref={detailDialogRef}
        className="drawer-dialog"
        aria-labelledby="drv-detail-title"
        onCancel={(e) => {
          e.preventDefault();
          setDetailTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setDetailTarget(null))}
      >
        {detailTarget && (
          <div className="drawer-shell">
            <div className="drawer-header">
              <h2 id="drv-detail-title" className="dialog-title">{detailTarget.name}</h2>
              <button type="button" className="dialog-close" aria-label="Close" onClick={() => setDetailTarget(null)}>
                ×
              </button>
            </div>
            <div className="drawer-body">
              <dl className="detail-list">
                <div className="detail-row">
                  <dt>National ID</dt>
                  <dd className="mono">{maskNid(detailTarget.nationalId)}</dd>
                </div>
                <div className="detail-row">
                  <dt>Licence expiry</dt>
                  <dd className="tabular">{detailTarget.licenseExpiry ?? '—'}</dd>
                </div>
                <div className="detail-row">
                  <dt>Vehicle</dt>
                  <dd className="mono">
                    {detailTarget.plateNo} · {detailTarget.seatCapacity ?? linkedVehicle?.capacity ?? '—'} seats
                  </dd>
                </div>
                <div className="detail-row">
                  <dt>Licence status</dt>
                  <dd>
                    <span className={`badge ${licenseBadge(detailTarget.status).cls}`}>
                      {licenseBadge(detailTarget.status).label}
                    </span>
                  </dd>
                </div>
                {linkedVehicle && (
                  <div className="detail-row">
                    <dt>Vehicle capability</dt>
                    <dd>
                      <span className={`badge ${capabilityBadge(linkedVehicle.capabilityStatus).cls}`}>
                        {capabilityBadge(linkedVehicle.capabilityStatus).label}
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
            <div className="drawer-footer">
              {linkedVehicle && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openInspectModal(linkedVehicle)}
                >
                  Inspect vehicle
                </button>
              )}
              <button type="button" className="btn btn-outline" onClick={() => setDetailTarget(null)}>
                Close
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
                <h2 id="veh-inspect-title" className="dialog-title">Vehicle capability</h2>
                <p className="dialog-subtitle mono">{inspectTarget.plateNo}</p>
              </div>
              <button type="button" className="dialog-close" aria-label="Close" onClick={() => setInspectTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group">
                <label htmlFor="veh-cap-status">Capability status</label>
                <select
                  id="veh-cap-status"
                  name="capabilityStatus"
                  value={inspectStatus}
                  onChange={(e) => {
                    setInspectStatus(e.target.value as CapabilityStatus);
                    if (inspectError) setInspectError('');
                  }}
                >
                  <option value="passed">Passed</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="veh-cap-notes">Inspection notes</label>
                <textarea
                  id="veh-cap-notes"
                  name="inspectionNotes"
                  rows={3}
                  autoComplete="off"
                  placeholder="Enter inspection details or reason"
                  aria-invalid={Boolean(inspectError)}
                  value={inspectNotes}
                  onChange={(e) => {
                    setInspectNotes(e.target.value);
                    if (inspectError) setInspectError('');
                  }}
                />
                {inspectError && <p className="field-error" role="alert">{inspectError}</p>}
              </div>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setInspectTarget(null)}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={`btn ${inspectStatus === 'suspended' ? 'btn-danger-solid' : 'btn-primary'}`}
              >
                Save status
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
