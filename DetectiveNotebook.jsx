import React, { useState } from 'react';
import { CLUE_CONNECTIONS, EVIDENCE, SUSPECTS } from '../data/mysteryData.js';

export default function DetectiveNotebook({
  notes,
  onAddNote,
  onDeleteNote,
  collectedEvidence,
  discoveredConnections,
  suspicions,
  exposedLies
}) {
  const [tab, setTab] = useState('notes');
  const [draft, setDraft] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setDraft('');
  };

  const unansweredQuestions = [
    {
      q: 'How did the thief enter the Study without breaking the window?',
      solved: discoveredConnections.includes('conn_secret_entry') || discoveredConnections.includes('conn_no_breakin')
    },
    {
      q: 'Why was a "V.H." black glove left beside the safe?',
      solved: discoveredConnections.includes('conn_planted_glove')
    },
    {
      q: 'What did the blood-stained handkerchief and muddy footprint really mean?',
      solved: discoveredConnections.includes('conn_marcus_alibi')
    },
    {
      q: 'Who is "C.M." in Lord Arthur’s torn letter?',
      solved: discoveredConnections.includes('conn_moreau_plot')
    }
  ];

  const tabs = [
    { id: 'notes', label: '📝 My Notes' },
    { id: 'suspects', label: '👥 Suspects' },
    { id: 'evidence', label: '🔍 Evidence' },
    { id: 'connections', label: '🔗 Connections' },
    { id: 'questions', label: '❓ Unanswered Questions' }
  ];

  return (
    <div className="glass-panel animate-in" style={{ padding: '24px' }}>
      <h2 className="font-display" style={{ fontSize: '1.45rem', color: 'var(--accent-amber)', marginBottom: '14px' }}>
        📓 DETECTIVE NOTEBOOK
      </h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            className={tab === t.id ? 'btn-gold' : 'btn-secondary'}
            style={{ padding: '8px 14px', fontSize: '0.86rem' }}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'notes' && (
        <div>
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write an observation, timeline note, or suspicion..."
              style={{
                flex: 1,
                minWidth: '220px',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#f8fafc',
                fontSize: '0.95rem'
              }}
            />
            <button type="submit" className="btn-gold">
              + Add Note
            </button>
          </form>

          {notes.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              Your notebook is empty. Record observations here—they are automatically saved.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '10px' }}>
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="glass-card"
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div>
                    <div style={{ color: '#f1f5f9', fontSize: '0.95rem' }}>{note.text}</div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      {note.createdAt}
                    </div>
                  </div>
                  <button
                    className="btn-secondary"
                    style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                    onClick={() => onDeleteNote(note.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'suspects' && (
        <div style={{ display: 'grid', gap: '10px' }}>
          {SUSPECTS.map((s) => {
            const pct = suspicions[s.id] ?? s.initialSuspicion;
            const caught = exposedLies.some((l) => l.startsWith(`${s.id}:`));
            return (
              <div key={s.id} className="glass-card" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>
                    {s.avatar} {s.name} ({s.occupation})
                  </span>
                  <span className="font-mono" style={{ color: '#fbbf24' }}>
                    Suspicion: {pct}% {caught ? '• Lie Caught' : ''}
                  </span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Alibi: {s.alibi}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'evidence' && (
        <div style={{ display: 'grid', gap: '10px' }}>
          {collectedEvidence.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No evidence logged yet.</p>
          ) : (
            collectedEvidence.map((id) => {
              const ev = EVIDENCE[id];
              if (!ev) return null;
              return (
                <div key={id} className="glass-card" style={{ padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700 }}>
                    {ev.icon} {ev.name}{' '}
                    <span style={{ fontSize: '0.78rem', color: 'var(--accent-amber)' }}>({ev.foundAt})</span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#cbd5e1', marginTop: '3px' }}>
                    {ev.suspectedConnection}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'connections' && (
        <div style={{ display: 'grid', gap: '10px' }}>
          {discoveredConnections.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              No clue connections unlocked yet. Use the Evidence Board to link pairs of clues.
            </p>
          ) : (
            discoveredConnections.map((cid) => {
              const c = CLUE_CONNECTIONS.find((item) => item.id === cid);
              if (!c) return null;
              return (
                <div key={cid} className="glass-card" style={{ padding: '12px 14px' }}>
                  <div style={{ fontWeight: 700, color: '#34d399' }}>🔗 {c.title}</div>
                  <div style={{ fontSize: '0.88rem', color: '#e2e8f0', marginTop: '4px' }}>{c.summary}</div>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'questions' && (
        <div style={{ display: 'grid', gap: '10px' }}>
          {unansweredQuestions.map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span style={{ color: item.solved ? '#94a3b8' : '#f8fafc', textDecoration: item.solved ? 'line-through' : 'none' }}>
                ❓ {item.q}
              </span>
              <span className="font-mono" style={{ fontSize: '0.78rem', color: item.solved ? '#34d399' : '#fbbf24' }}>
                {item.solved ? 'RESOLVED' : 'OPEN'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
