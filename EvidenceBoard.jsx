import React, { useState } from 'react';
import { CLUE_CONNECTIONS, EVIDENCE } from '../data/mysteryData.js';
import { soundEngine } from '../utils/soundEngine.js';

export default function EvidenceBoard({
  collectedEvidence,
  discoveredConnections,
  onDiscoverConnection
}) {
  const [selectedInspect, setSelectedInspect] = useState(null);
  const [connectPair, setConnectPair] = useState([]);
  const [connectFeedback, setConnectFeedback] = useState(null);

  const evidenceList = collectedEvidence.map((id) => EVIDENCE[id]).filter(Boolean);

  const toggleConnectSelect = (id) => {
    setConnectFeedback(null);
    if (connectPair.includes(id)) {
      setConnectPair(connectPair.filter((item) => item !== id));
      return;
    }
    if (connectPair.length < 2) {
      setConnectPair([...connectPair, id]);
    } else {
      setConnectPair([connectPair[1], id]);
    }
  };

  const attemptConnection = () => {
    if (connectPair.length !== 2) return;
    const [a, b] = connectPair;
    const match = CLUE_CONNECTIONS.find(
      (c) => (c.pair[0] === a && c.pair[1] === b) || (c.pair[0] === b && c.pair[1] === a)
    );

    if (match) {
      const isNew = !discoveredConnections.includes(match.id);
      if (isNew) {
        onDiscoverConnection(match.id);
      }
      soundEngine.playCorrect();
      setConnectFeedback({
        ok: true,
        title: `🔗 CONNECTION FOUND! — ${match.title}`,
        message: match.summary
      });
      setConnectPair([]);
    } else {
      soundEngine.playWrong();
      setConnectFeedback({
        ok: false,
        title: 'No Direct Link',
        message: 'Those two pieces of evidence do not form a clear deduction together. Keep looking!'
      });
    }
  };

  return (
    <div style={{ display: 'grid', gap: '18px' }}>
      {/* Clue Connection Bar */}
      <div className="glass-panel animate-in" style={{ padding: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div>
            <h2 className="font-display" style={{ fontSize: '1.35rem', color: 'var(--accent-amber)' }}>
              🔗 DETECTIVE CONNECTION BOARD
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '3px' }}>
              Select any 2 evidence cards below and test if they reveal a hidden twist ({discoveredConnections.length}/
              {CLUE_CONNECTIONS.length} found).
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span className="font-mono" style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
              Selected: {connectPair.length}/2
            </span>
            <button
              className="btn-gold"
              disabled={connectPair.length !== 2}
              onClick={attemptConnection}
            >
              🔗 Connect Clues
            </button>
          </div>
        </div>

        {connectFeedback && (
          <div
            className="animate-in"
            style={{
              marginTop: '14px',
              padding: '14px 16px',
              borderRadius: '10px',
              background: connectFeedback.ok ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.12)',
              border: connectFeedback.ok
                ? '1px solid rgba(16, 185, 129, 0.5)'
                : '1px solid rgba(239, 68, 68, 0.35)'
            }}
          >
            <div style={{ fontWeight: 700, color: connectFeedback.ok ? '#34d399' : '#fca5a5' }}>
              {connectFeedback.title}
            </div>
            <p style={{ fontSize: '0.92rem', color: '#e2e8f0', marginTop: '4px' }}>{connectFeedback.message}</p>
          </div>
        )}

        {discoveredConnections.length > 0 && (
          <div style={{ marginTop: '16px', display: 'grid', gap: '10px' }}>
            {discoveredConnections.map((cid) => {
              const conn = CLUE_CONNECTIONS.find((c) => c.id === cid);
              if (!conn) return null;
              return (
                <div
                  key={cid}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.35)'
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--accent-amber)', fontSize: '0.95rem' }}>
                    🔗 {conn.title}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#e2e8f0', marginTop: '3px' }}>{conn.summary}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Evidence Grid */}
      <div className="glass-panel animate-in" style={{ padding: '22px' }}>
        <h3 className="font-display" style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '14px' }}>
          📁 EVIDENCE INVENTORY ({evidenceList.length}/{Object.keys(EVIDENCE).length})
        </h3>

        {evidenceList.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>
            No evidence collected yet. Visit locations on the Mansion Map to search for clues!
          </p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(245px, 1fr))',
              gap: '14px'
            }}
          >
            {evidenceList.map((ev) => {
              const isSelectedForLink = connectPair.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="glass-card"
                  style={{
                    padding: '16px',
                    borderColor: isSelectedForLink
                      ? 'var(--accent-amber)'
                      : 'rgba(148, 163, 184, 0.2)',
                    boxShadow: isSelectedForLink ? '0 0 18px rgba(245, 158, 11, 0.28)' : undefined
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.75rem' }}>{ev.icon}</span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.7rem',
                        padding: '3px 8px',
                        borderRadius: '999px',
                        background:
                          ev.importance === 'Critical'
                            ? 'rgba(239, 68, 68, 0.18)'
                            : ev.importance === 'Red Herring'
                            ? 'rgba(245, 158, 11, 0.16)'
                            : 'rgba(56, 189, 248, 0.16)',
                        color:
                          ev.importance === 'Critical'
                            ? '#fca5a5'
                            : ev.importance === 'Red Herring'
                            ? '#fcd34d'
                            : '#7dd3fc'
                      }}
                    >
                      {ev.importance.toUpperCase()}
                    </span>
                  </div>

                  <div style={{ fontWeight: 700, marginTop: '10px', fontSize: '1.02rem' }}>{ev.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Found in: {ev.foundAt}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '8px', lineHeight: 1.45 }}>
                    {ev.description}
                  </p>

                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button
                      className="btn-secondary"
                      style={{ flex: 1, padding: '7px 10px', fontSize: '0.8rem' }}
                      onClick={() => {
                        soundEngine.playOpenEvidence();
                        setSelectedInspect(ev);
                      }}
                    >
                      🔍 Inspect
                    </button>
                    <button
                      className={isSelectedForLink ? 'btn-gold' : 'btn-secondary'}
                      style={{ flex: 1, padding: '7px 10px', fontSize: '0.8rem' }}
                      onClick={() => toggleConnectSelect(ev.id)}
                    >
                      {isSelectedForLink ? '✓ Linked' : '🔗 Link'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Inspect Modal */}
      {selectedInspect && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(3, 6, 15, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            padding: '20px'
          }}
          onClick={() => setSelectedInspect(null)}
        >
          <div
            className="glass-panel animate-in"
            style={{ maxWidth: '500px', width: '100%', padding: '26px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '2.4rem' }}>{selectedInspect.icon}</span>
              <button className="btn-secondary" onClick={() => setSelectedInspect(null)}>
                ✕ Close
              </button>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.4rem', color: 'var(--accent-amber)', marginTop: '10px' }}>
              {selectedInspect.name}
            </h3>
            <p className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Location: {selectedInspect.foundAt} | Tag: {selectedInspect.importance}
            </p>
            <p style={{ marginTop: '14px', lineHeight: 1.6, color: '#f1f5f9' }}>
              {selectedInspect.description}
            </p>
            <div
              style={{
                marginTop: '16px',
                padding: '12px',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.28)'
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7dd3fc' }}>
                DETECTIVE ANALYSIS
              </div>
              <div style={{ fontSize: '0.9rem', marginTop: '4px', color: '#e2e8f0' }}>
                {selectedInspect.suspectedConnection}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
