import React, { useState } from 'react';
import { DEDUCTION_OPTIONS } from '../data/mysteryData.js';

export default function FinalDeduction({ onSubmitDeduction, onCancel }) {
  const [culprit, setCulprit] = useState('');
  const [motive, setMotive] = useState('');
  const [method, setMethod] = useState('');
  const [proof, setProof] = useState('');

  const canSubmit = culprit && motive && method && proof;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmitDeduction({ culprit, motive, method, proof });
  };

  return (
    <div className="glass-panel animate-in" style={{ padding: '26px', maxWidth: '760px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: '1.65rem', color: 'var(--accent-amber)' }}>
            🧠 FINAL DEDUCTION
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
            Present your complete case to Scotland Yard. Your rank and ending depend on your accuracy.
          </p>
        </div>
        <button className="btn-secondary" onClick={onCancel}>
          ← Continue Investigating
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: '20px', display: 'grid', gap: '18px' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '8px', color: '#fbbf24' }}>
            1. Who is the culprit?
          </label>
          <select
            value={culprit}
            onChange={(e) => setCulprit(e.target.value)}
            style={selectStyle}
          >
            <option value="">-- Select Suspect --</option>
            {DEDUCTION_OPTIONS.culprits.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '8px', color: '#fbbf24' }}>
            2. What was their motive?
          </label>
          <select
            value={motive}
            onChange={(e) => setMotive(e.target.value)}
            style={selectStyle}
          >
            <option value="">-- Select Motive --</option>
            {DEDUCTION_OPTIONS.motives.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '8px', color: '#fbbf24' }}>
            3. How did they commit the crime?
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            style={selectStyle}
          >
            <option value="">-- Select Method --</option>
            {DEDUCTION_OPTIONS.methods.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '8px', color: '#fbbf24' }}>
            4. Which key evidence proves it?
          </label>
          <select
            value={proof}
            onChange={(e) => setProof(e.target.value)}
            style={selectStyle}
          >
            <option value="">-- Select Key Proof --</option>
            {DEDUCTION_OPTIONS.proofs.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '6px' }}>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-gold" disabled={!canSubmit}>
            ⚖️ SUBMIT FINAL ACCUSATION
          </button>
        </div>
      </form>
    </div>
  );
}

const selectStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  background: 'rgba(15, 23, 42, 0.92)',
  color: '#f8fafc',
  border: '1px solid rgba(148, 163, 184, 0.3)',
  fontSize: '0.95rem'
};
