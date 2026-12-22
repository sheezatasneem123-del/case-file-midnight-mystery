import React, { useState } from 'react';
import { EVIDENCE, SUSPECTS } from '../data/mysteryData.js';
import { soundEngine } from '../utils/soundEngine.js';
import TypewriterText from './TypewriterText.jsx';

export default function InterrogationRoom({
  collectedEvidence,
  suspicions,
  exposedLies,
  questionedSuspects,
  onAdjustSuspicion,
  onExposeLie,
  onMarkQuestioned
}) {
  const [selectedId, setSelectedId] = useState(SUSPECTS[0].id);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [challengeMode, setChallengeMode] = useState(false);
  const [challengeFeedback, setChallengeFeedback] = useState(null);
  const [decisionNote, setDecisionNote] = useState(null);

  const suspect = SUSPECTS.find((s) => s.id === selectedId) || SUSPECTS[0];
  const suspicionVal = suspicions[suspect.id] ?? suspect.initialSuspicion;

  const renderBar = (pct) => {
    const filled = Math.round((pct / 100) * 10);
    return `${'█'.repeat(filled)}${'░'.repeat(10 - filled)} ${pct}%`;
  };

  const handleAsk = (q) => {
    soundEngine.playInterrogation();
    onMarkQuestioned(suspect.id);
    setActiveQuestion(q);
    setChallengeMode(false);
    setChallengeFeedback(null);
    setDecisionNote(null);
  };

  const handleChallengePick = (evId) => {
    if (!activeQuestion) return;
    const isMatch = activeQuestion.contradictingIds?.includes(evId);

    if (isMatch) {
      soundEngine.playCorrect();
      onExposeLie(suspect.id, activeQuestion.id);
      onAdjustSuspicion(suspect.id, suspect.id === 'clara' ? 35 : 15);
      setChallengeFeedback({
        ok: true,
        text: `CAUGHT IN A LIE! ${activeQuestion.lieExposedText}`
      });
      setChallengeMode(false);
    } else {
      soundEngine.playWrong();
      setChallengeFeedback({
        ok: false,
        text: "That evidence doesn't contradict their statement."
      });
    }
  };

  const handleTrust = () => {
    onAdjustSuspicion(suspect.id, -8);
    setDecisionNote(`You chose to take ${suspect.name}'s statement at face value for now (-8% suspicion).`);
  };

  const handlePress = () => {
    onAdjustSuspicion(suspect.id, 6);
    setDecisionNote(`You pressed ${suspect.name} aggressively (+6% suspicion). They seem visibly rattled.`);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
      {/* Suspect Roster */}
      <div className="glass-panel animate-in" style={{ padding: '20px' }}>
        <h2 className="font-display" style={{ fontSize: '1.3rem', color: 'var(--accent-amber)', marginBottom: '12px' }}>
          👥 SUSPECTS
        </h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          {SUSPECTS.map((s) => {
            const pct = suspicions[s.id] ?? s.initialSuspicion;
            const active = s.id === suspect.id;
            const lieCaught = exposedLies.some((l) => l.startsWith(`${s.id}:`));
            return (
              <button
                key={s.id}
                onClick={() => {
                  setSelectedId(s.id);
                  setActiveQuestion(null);
                  setChallengeMode(false);
                  setChallengeFeedback(null);
                  setDecisionNote(null);
                }}
                className="glass-card"
                style={{
                  padding: '12px 14px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  borderColor: active ? 'var(--accent-amber)' : 'rgba(148, 163, 184, 0.2)',
                  background: active ? 'rgba(245, 158, 11, 0.12)' : undefined
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700 }}>
                    {s.avatar} {s.name}
                  </span>
                  {lieCaught && (
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: '#f87171' }}>
                      LIE EXPOSED
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {s.occupation}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.78rem',
                    marginTop: '6px',
                    color: pct >= 70 ? '#f87171' : pct >= 45 ? '#fbbf24' : '#38bdf8'
                  }}
                >
                  {renderBar(pct)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Interrogation Panel */}
      <div className="glass-panel animate-in" style={{ padding: '22px', gridColumn: 'span 2' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--accent-amber)' }}>
              {suspect.avatar} {suspect.name}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Age {suspect.age} • {suspect.occupation} • {suspect.relationship}
            </p>
          </div>
          <div className="font-mono" style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>SUSPICION METER</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: suspicionVal >= 70 ? '#f87171' : '#fbbf24' }}>
              {renderBar(suspicionVal)}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '14px',
            padding: '14px',
            borderRadius: '10px',
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(148, 163, 184, 0.18)',
            display: 'grid',
            gap: '6px',
            fontSize: '0.88rem'
          }}
        >
          <div>
            <strong style={{ color: '#fbbf24' }}>Personality:</strong> {suspect.personality}
          </div>
          <div>
            <strong style={{ color: '#fbbf24' }}>Motive:</strong> {suspect.motive}
          </div>
          <div>
            <strong style={{ color: '#fbbf24' }}>Stated Alibi:</strong> {suspect.alibi}
          </div>
        </div>

        {/* Questions */}
        <div style={{ marginTop: '18px' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
            ASK A QUESTION ({questionedSuspects.includes(suspect.id) ? 'Interviewed' : 'Not yet questioned'}):
          </div>
          <div style={{ display: 'grid', gap: '8px' }}>
            {suspect.questions.map((q) => (
              <button
                key={q.id}
                className="btn-secondary"
                style={{ textAlign: 'left', padding: '10px 14px' }}
                onClick={() => handleAsk(q)}
              >
                💬 "{q.prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Dialogue Response */}
        {activeQuestion && (
          <div
            className="animate-in"
            style={{
              marginTop: '18px',
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(30, 41, 59, 0.85)',
              border: '1px solid rgba(245, 158, 11, 0.35)'
            }}
          >
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 700 }}>
              {suspect.name.toUpperCase()} SAYS:
            </div>
            <p style={{ marginTop: '6px', lineHeight: 1.6, fontSize: '1rem', color: '#f8fafc' }}>
              "<TypewriterText text={activeQuestion.answer} />"
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
              {activeQuestion.isLieStatement &&
                !exposedLies.includes(`${suspect.id}:${activeQuestion.id}`) && (
                  <button
                    className="btn-danger"
                    onClick={() => {
                      setChallengeMode(!challengeMode);
                      setChallengeFeedback(null);
                    }}
                  >
                    ⚠️ CHALLENGE STATEMENT
                  </button>
                )}
              <button className="btn-secondary" onClick={handleTrust}>
                🤝 Trust Statement
              </button>
              <button className="btn-secondary" onClick={handlePress}>
                ⚡ Press Harder
              </button>
            </div>

            {decisionNote && (
              <p style={{ marginTop: '10px', fontSize: '0.85rem', color: '#94a3b8' }}>{decisionNote}</p>
            )}

            {challengeMode && (
              <div
                className="animate-in"
                style={{
                  marginTop: '14px',
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'rgba(127, 29, 29, 0.25)',
                  border: '1px solid rgba(239, 68, 68, 0.4)'
                }}
              >
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fca5a5', marginBottom: '8px' }}>
                  Select the evidence that proves {suspect.name} is lying:
                </div>
                {collectedEvidence.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
                    You haven’t collected any evidence yet. Search the mansion first!
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {collectedEvidence.map((evId) => {
                      const ev = EVIDENCE[evId];
                      if (!ev) return null;
                      return (
                        <button
                          key={evId}
                          className="btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                          onClick={() => handleChallengePick(evId)}
                        >
                          {ev.icon} {ev.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {challengeFeedback && (
              <div
                className="animate-in"
                style={{
                  marginTop: '12px',
                  padding: '12px',
                  borderRadius: '10px',
                  background: challengeFeedback.ok
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(239, 68, 68, 0.16)',
                  border: challengeFeedback.ok
                    ? '1px solid rgba(16, 185, 129, 0.5)'
                    : '1px solid rgba(239, 68, 68, 0.45)',
                  color: challengeFeedback.ok ? '#34d399' : '#fca5a5',
                  fontWeight: 600
                }}
              >
                {challengeFeedback.text}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
