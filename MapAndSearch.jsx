import React, { useState } from 'react';
import { EVIDENCE, LOCATIONS } from '../data/mysteryData.js';
import { soundEngine } from '../utils/soundEngine.js';

export default function MapAndSearch({
  collectedEvidence,
  searchedObjects,
  onDiscoverEvidence,
  onMarkSearched
}) {
  const [activeLocId, setActiveLocId] = useState(null);
  const [searchingObjId, setSearchingObjId] = useState(null);
  const [searchResult, setSearchResult] = useState(null);

  const isLocationUnlocked = (loc) => {
    if (loc.unlockedByDefault) return true;
    if (loc.id === 'study') {
      return collectedEvidence.length >= 3 || collectedEvidence.includes('unknown_brass_key');
    }
    if (loc.id === 'garden') {
      return (
        collectedEvidence.includes('muddy_footprint') ||
        collectedEvidence.includes('blood_handkerchief') ||
        collectedEvidence.length >= 5
      );
    }
    return true;
  };

  const activeLocation = LOCATIONS.find((l) => l.id === activeLocId);

  const handleSearchObject = (obj) => {
    if (searchingObjId) return;
    setSearchingObjId(obj.id);
    setSearchResult(null);

    setTimeout(() => {
      setSearchingObjId(null);
      onMarkSearched(obj.id);

      if (obj.evidenceId) {
        const ev = EVIDENCE[obj.evidenceId];
        const alreadyHave = collectedEvidence.includes(obj.evidenceId);
        if (!alreadyHave) {
          onDiscoverEvidence(obj.evidenceId);
          soundEngine.playEvidenceFound();
        } else {
          soundEngine.playOpenEvidence();
        }
        setSearchResult({
          type: alreadyHave ? 'recheck' : 'evidence',
          title: ev.name,
          icon: ev.icon,
          message: alreadyHave
            ? `You already collected "${ev.name}".`
            : `EVIDENCE COLLECTED: ${ev.name} — ${ev.description}`
        });
      } else {
        soundEngine.playOpenEvidence();
        setSearchResult({
          type: 'harmless',
          title: obj.name,
          icon: obj.icon,
          message: obj.harmlessText
        });
      }
    }, 850);
  };

  if (activeLocation) {
    return (
      <div className="glass-panel animate-in" style={{ padding: '24px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '18px'
          }}
        >
          <div>
            <h2 className="font-display" style={{ fontSize: '1.55rem', color: 'var(--accent-amber)' }}>
              {activeLocation.icon} {activeLocation.name}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.95rem' }}>
              {activeLocation.description}
            </p>
          </div>
          <button
            className="btn-secondary"
            onClick={() => {
              setActiveLocId(null);
              setSearchResult(null);
            }}
          >
            ← Back to Mansion Map
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px'
          }}
        >
          {activeLocation.objects.map((obj) => {
            const isSearched = searchedObjects.includes(obj.id);
            const isScanning = searchingObjId === obj.id;
            const hasEvidence = Boolean(obj.evidenceId && collectedEvidence.includes(obj.evidenceId));

            return (
              <button
                key={obj.id}
                onClick={() => handleSearchObject(obj)}
                disabled={Boolean(searchingObjId)}
                className={`glass-card ${isScanning ? 'search-sweep' : ''}`}
                style={{
                  padding: '18px',
                  textAlign: 'left',
                  cursor: searchingObjId ? 'wait' : 'pointer',
                  color: 'var(--text-primary)',
                  borderColor: hasEvidence
                    ? 'rgba(16, 185, 129, 0.5)'
                    : isSearched
                    ? 'rgba(148, 163, 184, 0.25)'
                    : 'rgba(245, 158, 11, 0.3)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.75rem' }}>{obj.icon}</span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      padding: '3px 8px',
                      borderRadius: '999px',
                      background: hasEvidence
                        ? 'rgba(16, 185, 129, 0.18)'
                        : isSearched
                        ? 'rgba(148, 163, 184, 0.16)'
                        : 'rgba(245, 158, 11, 0.18)',
                      color: hasEvidence ? '#34d399' : isSearched ? '#94a3b8' : '#fbbf24'
                    }}
                  >
                    {isScanning ? 'SEARCHING...' : hasEvidence ? 'CLUE FOUND' : isSearched ? 'CHECKED' : '🔍 SEARCH'}
                  </span>
                </div>
                <div style={{ marginTop: '12px', fontWeight: 700, fontSize: '1.05rem' }}>{obj.name}</div>
              </button>
            );
          })}
        </div>

        {searchResult && (
          <div
            className="animate-in"
            style={{
              marginTop: '20px',
              padding: '16px 18px',
              borderRadius: '12px',
              background:
                searchResult.type === 'evidence'
                  ? 'rgba(16, 185, 129, 0.14)'
                  : 'rgba(30, 41, 59, 0.75)',
              border:
                searchResult.type === 'evidence'
                  ? '1px solid rgba(16, 185, 129, 0.5)'
                  : '1px solid rgba(148, 163, 184, 0.28)'
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: '4px', color: searchResult.type === 'evidence' ? '#34d399' : '#fbbf24' }}>
              {searchResult.icon} {searchResult.title}
            </div>
            <p style={{ color: '#e2e8f0', lineHeight: 1.5, fontSize: '0.95rem' }}>{searchResult.message}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="glass-panel animate-in" style={{ padding: '24px' }}>
      <div style={{ marginBottom: '18px' }}>
        <h2 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--accent-amber)' }}>
          🗺️ BLACKWOOD MANOR — INVESTIGATION MAP
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginTop: '4px' }}>
          Select a room to inspect objects and gather clues. Locked wings open as your investigation progresses.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px'
        }}
      >
        {LOCATIONS.map((loc) => {
          const unlocked = isLocationUnlocked(loc);
          const totalClues = loc.objects.filter((o) => o.evidenceId).length;
          const foundClues = loc.objects.filter(
            (o) => o.evidenceId && collectedEvidence.includes(o.evidenceId)
          ).length;

          return (
            <div
              key={loc.id}
              onClick={() => {
                if (unlocked) {
                  setActiveLocId(loc.id);
                  setSearchResult(null);
                }
              }}
              className="glass-card"
              style={{
                padding: '18px',
                cursor: unlocked ? 'pointer' : 'not-allowed',
                opacity: unlocked ? 1 : 0.58,
                borderColor: unlocked ? 'rgba(245, 158, 11, 0.25)' : 'rgba(148, 163, 184, 0.15)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem' }}>{loc.icon}</span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    background: unlocked ? 'rgba(56, 189, 248, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: unlocked ? '#38bdf8' : '#f87171'
                  }}
                >
                  {unlocked ? `${foundClues}/${totalClues} CLUES` : '🔒 LOCKED'}
                </span>
              </div>
              <h3 style={{ marginTop: '10px', fontSize: '1.12rem', fontWeight: 700 }}>{loc.name}</h3>
              <p style={{ marginTop: '6px', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {unlocked ? loc.description : loc.unlockHint}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
