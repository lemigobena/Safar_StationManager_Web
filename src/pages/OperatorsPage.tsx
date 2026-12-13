import { useState, type FormEvent } from 'react';
import type { OperatorAccount } from '../types';

interface OperatorsPageProps {
  operators: OperatorAccount[];
  onAdd: (op: Omit<OperatorAccount, 'id' | 'isActive'>) => void;
  onDelete: (id: string) => void;
}

export function OperatorsPage({ operators, onAdd, onDelete }: OperatorsPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd({ name, email, phone });
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Station Operators</h1>
          <p className="page-subtitle">Register and manage counter operators assigned to this station</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 20, alignItems: 'start' }}>
        <form className="card" onSubmit={handleSubmit}>
          <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>Register Operator</h2>
          <div className="form-group"><label htmlFor="o-name">Full Name</label><input id="o-name" required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="o-email">Email</label><input id="o-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="o-phone">Phone</label><input id="o-phone" required placeholder="+2519..." value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Create Operator</button>
        </form>

        <div tabIndex={0} role="region" aria-labelledby="ops-cap" className="table-wrapper">
          <table>
            <caption id="ops-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Active Operators</caption>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Action</th></tr></thead>
            <tbody>
              {operators.map((op) => (
                <tr key={op.id}>
                  <td><strong>{op.name}</strong></td>
                  <td className="mono">{op.email}</td>
                  <td className="mono">{op.phone}</td>
                  <td><button type="button" className="btn btn-danger" onClick={() => onDelete(op.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
