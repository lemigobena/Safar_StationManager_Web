import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import type { RouteTariff } from '../types';

interface TariffsPageProps {
  tariffs: RouteTariff[];
  onAddTariff: (input: {
    destination: string;
    stops: number;
    officialFareEtb: number;
    reason?: string;
  }) => Promise<void>;
  onUpdateTariff: (
    routeId: string,
    input: {
      officialFareEtb?: number;
      stops?: number;
      isActive?: boolean;
      reason?: string;
    },
  ) => Promise<void>;
}

const MAX_FARE_ETB = 10_000;
const MAX_STOPS = 50;

function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function handleBackdropClick(e: MouseEvent<HTMLDialogElement>, close: () => void) {
  if (e.target === e.currentTarget) close();
}

export function TariffsPage({ tariffs, onAddTariff, onUpdateTariff }: TariffsPageProps) {
  const { t } = useLanguage();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addDest, setAddDest] = useState('');
  const [addStops, setAddStops] = useState('0');
  const [addFare, setAddFare] = useState('');
  const [addReason, setAddReason] = useState('');
  const [addErrors, setAddErrors] = useState<{ destination?: string; stops?: string; fare?: string; form?: string }>({});

  const [target, setTarget] = useState<RouteTariff | null>(null);
  const [fareInput, setFareInput] = useState('');
  const [editStops, setEditStops] = useState('0');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState('');
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = addDialogRef.current;
    if (!dialog) return;
    if (isAddOpen && !dialog.open) dialog.showModal();
    if (!isAddOpen && dialog.open) dialog.close();
  }, [isAddOpen]);

  useEffect(() => {
    const dialog = editDialogRef.current;
    if (!dialog) return;
    if (target && !dialog.open) dialog.showModal();
    if (!target && dialog.open) dialog.close();
  }, [target]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openAdd = () => {
    setAddDest('');
    setAddStops('0');
    setAddFare('');
    setAddReason('');
    setAddErrors({});
    setIsAddOpen(true);
  };

  const openEdit = (tariff: RouteTariff) => {
    setTarget(tariff);
    setFareInput(String(tariff.officialFareEtb));
    setEditStops(String(tariff.stops));
    setReason('');
    setError('');
  };

  const handleToggleActive = async (tariff: RouteTariff) => {
    setSubmitting(true);
    try {
      await onUpdateTariff(tariff.id, { isActive: !tariff.isActive });
      setToast(t.tariffs.toastToggled);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.tariffs.errorSaveFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanDest = addDest.trim();
    const parsedStops = Number(addStops.trim());
    const parsedFare = Number(addFare.replaceAll(',', '').trim());
    const nextErrors: { destination?: string; stops?: string; fare?: string } = {};

    if (cleanDest.length < 2) nextErrors.destination = t.tariffs.errorDestinationRequired;
    if (!Number.isInteger(parsedStops) || parsedStops < 0 || parsedStops > MAX_STOPS) {
      nextErrors.stops = t.tariffs.errorInvalidStops;
    }
    if (!Number.isFinite(parsedFare) || parsedFare <= 0 || parsedFare > MAX_FARE_ETB) {
      nextErrors.fare = t.tariffs.errorInvalidFare;
    }

    if (Object.keys(nextErrors).length > 0) {
      setAddErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setAddErrors({});
    try {
      await onAddTariff({
        destination: cleanDest,
        stops: parsedStops,
        officialFareEtb: Math.round(parsedFare * 100) / 100,
        reason: addReason.trim() || undefined,
      });
      setIsAddOpen(false);
      setToast(t.tariffs.toastCreated);
    } catch (err) {
      setAddErrors({ form: err instanceof Error ? err.message : t.tariffs.errorSaveFailed });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!target) return;
    const parsedFare = Number(fareInput.replaceAll(',', '').trim());
    const parsedStops = Number(editStops.trim());
    if (!Number.isFinite(parsedFare) || parsedFare <= 0 || parsedFare > MAX_FARE_ETB) {
      setError(t.tariffs.errorInvalidFare);
      return;
    }
    if (!Number.isInteger(parsedStops) || parsedStops < 0 || parsedStops > MAX_STOPS) {
      setError(t.tariffs.errorInvalidStops);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onUpdateTariff(target.id, {
        officialFareEtb: Math.round(parsedFare * 100) / 100,
        stops: parsedStops,
        reason: reason.trim() || undefined,
      });
      setTarget(null);
      setToast(t.tariffs.toastSaved);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.tariffs.errorSaveFailed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.tariffs.title}</h1>
          <p className="page-subtitle">{t.tariffs.subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          {t.tariffs.addBtn}
        </button>
      </div>

      <section className="card section-card">
        <div className="section-card-head">
          <h2 className="section-title">{t.tariffs.tableTitle}</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{t.tariffs.colRoute}</th>
                <th>{t.tariffs.colStops}</th>
                <th>{t.tariffs.colFare}</th>
                <th>{t.tariffs.colStatus}</th>
                <th>{t.tariffs.colUpdated}</th>
                <th>{t.tariffs.colUpdatedBy}</th>
                <th className="col-actions" />
              </tr>
            </thead>
            <tbody>
              {tariffs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    {t.tariffs.empty}
                  </td>
                </tr>
              ) : (
                tariffs.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div className="cell-primary">{row.routeName}</div>
                      <div className="cell-subtext">
                        {row.origin} → {row.destination}
                      </div>
                    </td>
                    <td className="tabular">{row.stops}</td>
                    <td className="mono nowrap">ETB {row.officialFareEtb.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${row.isActive ? 'badge-active' : 'badge-locked'}`}>
                        {row.isActive ? t.tariffs.statusActive : t.tariffs.statusInactive}
                      </span>
                    </td>
                    <td className="tabular nowrap">{formatTime(row.lastUpdatedAt)}</td>
                    <td>{row.updatedByName}</td>
                    <td className="col-actions" style={{ whiteSpace: 'nowrap' }}>
                      <button type="button" className="btn-link" onClick={() => openEdit(row)}>
                        {t.tariffs.actionEdit}
                      </button>
                      {' · '}
                      <button
                        type="button"
                        className="btn-link"
                        disabled={submitting}
                        onClick={() => void handleToggleActive(row)}
                      >
                        {row.isActive ? t.tariffs.actionDisable : t.tariffs.actionEnable}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <dialog
        ref={addDialogRef}
        aria-labelledby="add-tariff-title"
        onCancel={(e) => {
          e.preventDefault();
          setIsAddOpen(false);
        }}
        onClick={(e) => handleBackdropClick(e, () => setIsAddOpen(false))}
      >
        <form onSubmit={handleAddSubmit} noValidate>
          <div className="dialog-header">
            <div>
              <h2 id="add-tariff-title" className="dialog-title">{t.tariffs.addModalTitle}</h2>
              <p className="dialog-subtitle">{t.tariffs.addModalSubtitle}</p>
            </div>
            <button type="button" className="dialog-close" aria-label={t.tariffs.close} onClick={() => setIsAddOpen(false)}>
              ×
            </button>
          </div>
          <div className="dialog-body">
            {addErrors.form && <div className="error-box" role="alert">{addErrors.form}</div>}
            <div className="form-group">
              <label htmlFor="add-tariff-dest">{t.tariffs.destinationLabel}</label>
              <input
                id="add-tariff-dest"
                type="text"
                autoComplete="off"
                placeholder={t.tariffs.destinationPlaceholder}
                aria-invalid={Boolean(addErrors.destination)}
                value={addDest}
                onChange={(e) => {
                  setAddDest(e.target.value);
                  if (addErrors.destination) setAddErrors((p) => ({ ...p, destination: undefined }));
                }}
              />
              {addErrors.destination && <p className="field-error" role="alert">{addErrors.destination}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="add-tariff-stops">{t.tariffs.stopsLabel}</label>
              <input
                id="add-tariff-stops"
                type="number"
                min={0}
                max={MAX_STOPS}
                step={1}
                placeholder={t.tariffs.stopsPlaceholder}
                aria-invalid={Boolean(addErrors.stops)}
                value={addStops}
                onChange={(e) => {
                  setAddStops(e.target.value);
                  if (addErrors.stops) setAddErrors((p) => ({ ...p, stops: undefined }));
                }}
              />
              {addErrors.stops && <p className="field-error" role="alert">{addErrors.stops}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="add-tariff-fare">{t.tariffs.fareLabel}</label>
              <input
                id="add-tariff-fare"
                type="number"
                min={1}
                max={MAX_FARE_ETB}
                step="0.01"
                autoComplete="off"
                placeholder={t.tariffs.farePlaceholder}
                aria-invalid={Boolean(addErrors.fare)}
                value={addFare}
                onChange={(e) => {
                  setAddFare(e.target.value);
                  if (addErrors.fare) setAddErrors((p) => ({ ...p, fare: undefined }));
                }}
              />
              {addErrors.fare && <p className="field-error" role="alert">{addErrors.fare}</p>}
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="add-tariff-reason">{t.tariffs.reasonLabel}</label>
              <input
                id="add-tariff-reason"
                type="text"
                autoComplete="off"
                placeholder={t.tariffs.reasonPlaceholder}
                value={addReason}
                onChange={(e) => setAddReason(e.target.value)}
              />
            </div>
          </div>
          <div className="dialog-actions">
            <button type="button" className="btn btn-outline" onClick={() => setIsAddOpen(false)}>
              {t.tariffs.cancel}
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {t.tariffs.createBtn}
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={editDialogRef}
        aria-labelledby="edit-tariff-title"
        onCancel={(e) => {
          e.preventDefault();
          setTarget(null);
        }}
        onClick={(e) => handleBackdropClick(e, () => setTarget(null))}
      >
        {target && (
          <form onSubmit={handleEditSubmit} noValidate>
            <div className="dialog-header">
              <div>
                <h2 id="edit-tariff-title" className="dialog-title">{t.tariffs.modalTitle}</h2>
                <p className="dialog-subtitle">{t.tariffs.modalSubtitle(target.routeName)}</p>
              </div>
              <button type="button" className="dialog-close" aria-label={t.tariffs.close} onClick={() => setTarget(null)}>
                ×
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group">
                <label htmlFor="tariff-stops">{t.tariffs.stopsLabel}</label>
                <input
                  id="tariff-stops"
                  type="number"
                  min={0}
                  max={MAX_STOPS}
                  step={1}
                  value={editStops}
                  onChange={(e) => {
                    setEditStops(e.target.value);
                    if (error) setError('');
                  }}
                />
              </div>
              <div className="form-group">
                <label htmlFor="tariff-fare">{t.tariffs.fareLabel}</label>
                <input
                  id="tariff-fare"
                  type="number"
                  min={1}
                  max={MAX_FARE_ETB}
                  step="0.01"
                  autoComplete="off"
                  placeholder={t.tariffs.farePlaceholder}
                  aria-invalid={Boolean(error)}
                  value={fareInput}
                  onChange={(e) => {
                    setFareInput(e.target.value);
                    if (error) setError('');
                  }}
                />
                {error && <p className="field-error" role="alert">{error}</p>}
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="tariff-reason">{t.tariffs.reasonLabel}</label>
                <input
                  id="tariff-reason"
                  type="text"
                  autoComplete="off"
                  placeholder={t.tariffs.reasonPlaceholder}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-outline" onClick={() => setTarget(null)}>
                {t.tariffs.cancel}
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {t.tariffs.save}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
