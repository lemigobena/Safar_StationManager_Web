import type { StationDriver } from '../types';

interface DriversVehiclesPageProps {
  drivers: StationDriver[];
  onDeleteDriver: (id: string) => void;
}

export function DriversVehiclesPage({ drivers, onDeleteDriver }: DriversVehiclesPageProps) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Drivers &amp; Vehicles</h1>
          <p className="page-subtitle">Oversight of NID-verified drivers operating at this terminal</p>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="sm-drv-cap" className="table-wrapper">
        <table>
          <caption id="sm-drv-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Registered Drivers</caption>
          <thead><tr><th>Driver</th><th>National ID</th><th>License</th><th>Plate</th><th>Trips</th><th>Action</th></tr></thead>
          <tbody>
            {drivers.map((d) => (
              <tr key={d.id}>
                <td><strong>{d.name}</strong></td>
                <td className="mono">{d.nationalId}</td>
                <td className="mono">{d.licenseNo}</td>
                <td className="mono">{d.plateNo}</td>
                <td className="tabular">{d.tripsCompleted}</td>
                <td><button type="button" className="btn btn-danger" onClick={() => onDeleteDriver(d.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
