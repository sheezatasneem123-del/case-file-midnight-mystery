import React, { useEffect, useState } from 'react';
import {
  ACHIEVEMENTS,
  CASE_INFO,
  HINTS,
  SUSPECTS
} from './data/mysteryData.js';
import { soundEngine } from './utils/soundEngine.js';
import RainBackdrop from './components/RainBackdrop.jsx';
import TypewriterText from './components/TypewriterText.jsx';
import MapAndSearch from './components/MapAndSearch.jsx';
import EvidenceBoard from './components/EvidenceBoard.jsx';
import InterrogationRoom from './components/InterrogationRoom.jsx';
import DetectiveNotebook from './components/DetectiveNotebook.jsx';
import FinalDeduction from './components/FinalDeduction.jsx';

const SAVE_KEY = 'midnight_mystery_save_v1';
const META_KEY = 'midnight_mystery_meta_v1';
const NOTES_KEY = 'midnight_mystery_notes_v1';
const TOTAL_TIME_SEC = 15 * 60;

const initialSuspicions = () =>
  SUSPECTS.reduce((acc, s) => {
    acc[s.id] = s.initialSuspicion;
    return acc;
  }, {});

function getRank(score) {
  if (score >= 900) return { title: '👑 Master Detective', color: '#fbbf24' };
  if (score >= 700) return { title: '⭐ Senior Detective', color: '#38bdf8' };
  if (score >= 500) return { title: '🕵️ Detective', color: '#34d399' };
  if (score >= 300) return { title: '🔎 Junior Detective', color: '#a78bfa' };
  return { title: '🔰 Rookie Detective', color: '#94a3b8' };
}

export default function App() {
  const [screen, setScreen] = useState('home'); // home | intro | play | ending | casefiles | rank | settings
  const [activeTab, setActiveTab] = useState('map'); // map | evidence | interrogate | notebook | deduct

  // Active case state
  const [collectedEvidence, setCollectedEvidence] = useState([]);
  const [searchedObjects, setSearchedObjects] = useState([]);
  const [discoveredConnections, setDiscoveredConnections] = useState([]);
  const [suspicions, setSuspicions] = useState(initialSuspicions);
  const [exposedLies, setExposedLies] = useState([]);
  const [questionedSuspects, setQuestionedSuspects] = useState([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [activeHint, setActiveHint] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME_SEC);
  const [wrongAccusations, setWrongAccusations] = useState(0);
  const [endingResult, setEndingResult] = useState(null);
  const [saveToast, setSaveToast] = useState('');

  // Persistent meta & notes
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [meta, setMeta] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem(META_KEY) || 'null') || {
          bestScore: 0,
          bestRank: '🔰 Rookie Detective',
          completedCases: 0,
          achievements: []
        }
      );
    } catch {
      return { bestScore: 0, bestRank: '🔰 Rookie Detective', completedCases: 0, achievements: [] };
    }
  });

  // Settings
  const [muted, setMuted] = useState(false);
  const [rainOn, setRainOn] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const [achievementToast, setAchievementToast] = useState(null);

  const hasSavedCase = Boolean(localStorage.getItem(SAVE_KEY));

  // Sync notes
  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  // Sync meta
  useEffect(() => {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  }, [meta]);

  // Timer tick during active gameplay
  useEffect(() => {
    if (screen !== 'play') return undefined;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [screen]);

  const unlockAchievement = (achId) => {
    setMeta((prev) => {
      if (prev.achievements.includes(achId)) return prev;
      const ach = ACHIEVEMENTS.find((a) => a.id === achId);
      if (ach) {
        soundEngine.playAchievement();
        setAchievementToast(ach);
        setTimeout(() => setAchievementToast(null), 3600);
      }
      return { ...prev, achievements: [...prev.achievements, achId] };
    });
  };

  const startNewCase = () => {
    soundEngine.ensureContext();
    soundEngine.setRainEnabled(rainOn);
    setCollectedEvidence([]);
    setSearchedObjects([]);
    setDiscoveredConnections([]);
    setSuspicions(initialSuspicions());
    setExposedLies([]);
    setQuestionedSuspects([]);
    setHintsUsed(0);
    setActiveHint(null);
    setTimeLeft(TOTAL_TIME_SEC);
    setWrongAccusations(0);
    setEndingResult(null);
    setActiveTab('map');
    setScreen('intro');
  };

  const saveProgress = () => {
    const payload = {
      collectedEvidence,
      searchedObjects,
      discoveredConnections,
      suspicions,
      exposedLies,
      questionedSuspects,
      hintsUsed,
      timeLeft,
      wrongAccusations
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    setSaveToast('💾 Progress Saved');
    setTimeout(() => setSaveToast(''), 2200);
  };

  const continueSavedCase = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (!raw) return;
      soundEngine.ensureContext();
      soundEngine.setRainEnabled(rainOn);
      setCollectedEvidence(raw.collectedEvidence || []);
      setSearchedObjects(raw.searchedObjects || []);
      setDiscoveredConnections(raw.discoveredConnections || []);
      setSuspicions(raw.suspicions || initialSuspicions());
      setExposedLies(raw.exposedLies || []);
      setQuestionedSuspects(raw.questionedSuspects || []);
      setHintsUsed(raw.hintsUsed || 0);
      setTimeLeft(raw.timeLeft ?? TOTAL_TIME_SEC);
      setWrongAccusations(raw.wrongAccusations || 0);
      setActiveTab('map');
      setScreen('play');
    } catch {
      startNewCase();
    }
  };

  const handleDiscoverEvidence = (evId) => {
    setCollectedEvidence((prev) => {
      if (prev.includes(evId)) return prev;
      const next = [...prev, evId];
      if (next.length === 1) unlockAchievement('first_clue');
      if (next.length >= 12) unlockAchievement('sharp_mind');
      return next;
    });
  };

  const handleMarkSearched = (objId) => {
    setSearchedObjects((prev) => (prev.includes(objId) ? prev : [...prev, objId]));
  };

  const handleDiscoverConnection = (connId) => {
    setDiscoveredConnections((prev) => {
      if (prev.includes(connId)) return prev;
      const next = [...prev, connId];
      if (next.length >= 3) unlockAchievement('master_connector');
      return next;
    });
  };

  const handleAdjustSuspicion = (suspectId, delta) => {
    setSuspicions((prev) => ({
      ...prev,
      [suspectId]: Math.max(5, Math.min(100, (prev[suspectId] ?? 50) + delta))
    }));
  };

  const handleExposeLie = (suspectId, questionId) => {
    const key = `${suspectId}:${questionId}`;
    setExposedLies((prev) => (prev.includes(key) ? prev : [...prev, key]));
    unlockAchievement('lie_detector');
  };

  const handleMarkQuestioned = (suspectId) => {
    setQuestionedSuspects((prev) => (prev.includes(suspectId) ? prev : [...prev, suspectId]));
  };

  const handleUseHint = () => {
    if (hintsUsed >= 3) return;
    const hintText = HINTS[hintsUsed];
    setHintsUsed((h) => h + 1);
    setActiveHint(hintText);
  };

  const finalizeCase = ({ type, title, summary, score }) => {
    const rank = getRank(score);
    const elapsedSec = TOTAL_TIME_SEC - timeLeft;
    if (type === 'perfect') {
      unlockAchievement('perfect_deduction');
      if (elapsedSec <= 360) unlockAchievement('speed_detective');
    }
    unlockAchievement('case_closed');

    setMeta((prev) => ({
      ...prev,
      bestScore: Math.max(prev.bestScore, score),
      bestRank: score >= prev.bestScore ? rank.title : prev.bestRank,
      completedCases: prev.completedCases + 1
    }));

    localStorage.removeItem(SAVE_KEY);
    setEndingResult({ type, title, summary, score, rank, elapsedSec });
    setScreen('ending');
  };

  const handleTimeOut = () => {
    soundEngine.playWrong();
    finalizeCase({
      type: 'unsolved',
      title: '😐 UNSOLVED CASE',
      summary:
        'Midnight passed and the storm cleared before an accusation was filed. The culprit slipped away with the Aurelian Chronometer.',
      score: Math.max(120, collectedEvidence.length * 18 + discoveredConnections.length * 40)
    });
  };

  const handleSubmitDeduction = ({ culprit, motive, method, proof }) => {
    const correctCulprit = culprit === 'clara';
    const correctMotive = motive === 'legacy';
    const correctMethod = method === 'secret_passage';
    const correctProof = proof === 'black_glove' || proof === 'torn_letter';

    const elapsedSec = TOTAL_TIME_SEC - timeLeft;
    const timeBonus = Math.max(0, Math.round((timeLeft / TOTAL_TIME_SEC) * 180));
    const baseScore =
      collectedEvidence.length * 22 +
      discoveredConnections.length * 60 +
      exposedLies.length * 45 -
      hintsUsed * 40 -
      wrongAccusations * 50 +
      timeBonus;

    if (!correctCulprit) {
      soundEngine.playWrong();
      setWrongAccusations((w) => w + 1);
      finalizeCase({
        type: 'wrong',
        title: '🚨 WRONG ACCUSATION',
        summary:
          'You arrested the wrong suspect! While Scotland Yard detained them, Clara Moreau quietly escaped with the Aurelian Chronometer, leaving behind her planted glove.',
        score: Math.max(80, baseScore)
      });
      return;
    }

    if (correctMotive && correctMethod && correctProof) {
      soundEngine.playCaseClosed();
      finalizeCase({
        type: 'perfect',
        title: '🏆 PERFECT DETECTIVE',
        summary:
          'Brilliant work! You proved Clara Moreau (Henri Moreau’s granddaughter) used the Grandfather Clock’s brass key at 11:30 PM during Victor’s alarm bypass, stole the Chronometer, and planted a Size-Small glove with her Prussian-blue archival ink to frame Victor!',
        score: Math.max(920, baseScore + 350)
      });
    } else {
      soundEngine.playCorrect();
      finalizeCase({
        type: 'good',
        title: '🥈 GOOD DETECTIVE',
        summary:
          'You correctly identified Clara Moreau as the thief! However, parts of your motive or method reasoning were incomplete, leaving a few loose ends in the official report.',
        score: Math.max(550, baseScore + 180)
      });
    }
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', padding: '20px' }}>
      <RainBackdrop />

      {/* Achievement Toast */}
      {achievementToast && (
        <div
          className="glass-panel animate-in pulse-gold"
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 60,
            padding: '14px 18px',
            borderColor: 'var(--accent-amber)'
          }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', fontWeight: 700 }}>
            ACHIEVEMENT UNLOCKED
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '2px' }}>
            {achievementToast.icon} {achievementToast.name}
          </div>
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1160px', margin: '0 auto' }}>
        {/* HOME SCREEN */}
        {screen === 'home' && (
          <div
            className="glass-panel animate-in"
            style={{
              maxWidth: '680px',
              margin: '48px auto',
              padding: '44px 32px',
              textAlign: 'center'
            }}
          >
            <div
              className="font-mono"
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: '999px',
                background: 'rgba(245, 158, 11, 0.14)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: 'var(--accent-amber)',
                fontSize: '0.78rem',
                letterSpacing: '2px',
                marginBottom: '16px'
              }}
            >
              BLACKWOOD MANOR • 11:30 PM
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.9rem, 4vw, 2.9rem)',
                color: '#f8fafc',
                textShadow: '0 0 28px rgba(245, 158, 11, 0.28)',
                lineHeight: 1.2
              }}
            >
              🕵️ CASE FILE:
              <br />
              <span style={{ color: 'var(--accent-amber)' }}>THE MIDNIGHT MYSTERY</span>
            </h1>

            <p style={{ color: 'var(--text-secondary)', marginTop: '14px', lineHeight: 1.6, fontSize: '1rem' }}>
              A priceless chronometer has vanished from a locked study during a raging storm.
              Search the manor, expose lies, connect the clues, and unmask the true culprit.
            </p>

            <div
              style={{
                display: 'grid',
                gap: '12px',
                maxWidth: '340px',
                margin: '30px auto 0'
              }}
            >
              <button className="btn-gold pulse-gold" onClick={startNewCase}>
                ▶ START INVESTIGATION
              </button>
              {hasSavedCase && (
                <button className="btn-secondary" onClick={continueSavedCase}>
                  ↩ CONTINUE CASE
                </button>
              )}
              <button className="btn-secondary" onClick={() => setScreen('casefiles')}>
                📁 CASE FILES
              </button>
              <button className="btn-secondary" onClick={() => setScreen('rank')}>
                🏆 DETECTIVE RANK
              </button>
              <button className="btn-secondary" onClick={() => setScreen('settings')}>
                ⚙ SETTINGS
              </button>
            </div>
          </div>
        )}

        {/* CASE INTRO */}
        {screen === 'intro' && (
          <div className="glass-panel animate-in" style={{ maxWidth: '760px', margin: '40px auto', padding: '34px' }}>
            <h2 className="font-display" style={{ fontSize: '1.7rem', color: 'var(--accent-amber)' }}>
              📁 {CASE_INFO.subtitle}
            </h2>
            <p className="font-mono" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
              {CASE_INFO.location} • Victim: {CASE_INFO.victim}
            </p>

            <div style={{ marginTop: '22px', display: 'grid', gap: '14px', lineHeight: 1.7, fontSize: '1.02rem' }}>
              {CASE_INFO.intro.map((para, idx) => (
                <p key={idx} style={{ color: '#e2e8f0' }}>
                  <TypewriterText text={para} speed={14} />
                </p>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px', gap: '12px' }}>
              <button className="btn-secondary" onClick={() => setScreen('home')}>
                ← Back
              </button>
              <button className="btn-gold" onClick={() => setScreen('play')}>
                🔍 Enter Blackwood Manor →
              </button>
            </div>
          </div>
        )}

        {/* ACTIVE INVESTIGATION */}
        {screen === 'play' && (
          <div style={{ display: 'grid', gap: '16px' }}>
            {/* Top HUD */}
            <header
              className="glass-panel"
              style={{
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div>
                <div className="font-display" style={{ fontSize: '1.05rem', color: 'var(--accent-amber)', fontWeight: 700 }}>
                  🕵️ THE MIDNIGHT MYSTERY
                </div>
                <div className="font-mono" style={{ fontSize: '0.8rem', color: timeLeft < 120 ? '#f87171' : '#cbd5e1' }}>
                  ⏱ Investigation Time: {formatTime(timeLeft)} • Clues: {collectedEvidence.length}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <button
                  className="btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  disabled={hintsUsed >= 3}
                  onClick={handleUseHint}
                >
                  💡 DETECTIVE HINT ({3 - hintsUsed})
                </button>
                <button
                  className="btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={saveProgress}
                >
                  {saveToast || '💾 SAVE PROGRESS'}
                </button>
                <button
                  className="btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.85rem' }}
                  onClick={toggleSound}
                  title="Toggle sound"
                >
                  {muted ? '🔇' : '🔊'}
                </button>
                <button
                  className="btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={() => setScreen('home')}
                >
                  🏠 Menu
                </button>
              </div>
            </header>

            {activeHint && (
              <div
                className="glass-panel animate-in"
                style={{
                  padding: '12px 16px',
                  borderColor: 'rgba(56, 189, 248, 0.45)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span style={{ color: '#bae6fd', fontSize: '0.92rem' }}>
                  💡 <strong>Detective Hint:</strong> {activeHint}
                </span>
                <button
                  className="btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                  onClick={() => setActiveHint(null)}
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Navigation Tabs */}
            <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                { id: 'map', label: '🗺️ Mansion Map' },
                { id: 'evidence', label: `📁 Evidence Board (${collectedEvidence.length})` },
                { id: 'interrogate', label: '👥 Interrogate Suspects' },
                { id: 'notebook', label: '📓 Notebook' },
                { id: 'deduct', label: '🧠 Final Deduction' }
              ].map((t) => (
                <button
                  key={t.id}
                  className={activeTab === t.id ? 'btn-gold' : 'btn-secondary'}
                  style={{ padding: '9px 15px', fontSize: '0.88rem' }}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </nav>

            {activeTab === 'map' && (
              <MapAndSearch
                collectedEvidence={collectedEvidence}
                searchedObjects={searchedObjects}
                onDiscoverEvidence={handleDiscoverEvidence}
                onMarkSearched={handleMarkSearched}
              />
            )}

            {activeTab === 'evidence' && (
              <EvidenceBoard
                collectedEvidence={collectedEvidence}
                discoveredConnections={discoveredConnections}
                onDiscoverConnection={handleDiscoverConnection}
              />
            )}

            {activeTab === 'interrogate' && (
              <InterrogationRoom
                collectedEvidence={collectedEvidence}
                suspicions={suspicions}
                exposedLies={exposedLies}
                questionedSuspects={questionedSuspects}
                onAdjustSuspicion={handleAdjustSuspicion}
                onExposeLie={handleExposeLie}
                onMarkQuestioned={handleMarkQuestioned}
              />
            )}

            {activeTab === 'notebook' && (
              <DetectiveNotebook
                notes={notes}
                onAddNote={(text) =>
                  setNotes((prev) => [
                    { id: Date.now(), text, createdAt: new Date().toLocaleTimeString() },
                    ...prev
                  ])
                }
                onDeleteNote={(id) => setNotes((prev) => prev.filter((n) => n.id !== id))}
                collectedEvidence={collectedEvidence}
                discoveredConnections={discoveredConnections}
                suspicions={suspicions}
                exposedLies={exposedLies}
              />
            )}

            {activeTab === 'deduct' && (
              <FinalDeduction
                onSubmitDeduction={handleSubmitDeduction}
                onCancel={() => setActiveTab('map')}
              />
            )}
          </div>
        )}

        {/* ENDING SCREEN */}
        {screen === 'ending' && endingResult && (
          <div className="glass-panel animate-in" style={{ maxWidth: '720px', margin: '40px auto', padding: '34px', textAlign: 'center' }}>
            <h2 className="font-display" style={{ fontSize: '2rem', color: 'var(--accent-amber)' }}>
              {endingResult.title}
            </h2>
            <p style={{ marginTop: '14px', lineHeight: 1.7, color: '#e2e8f0', fontSize: '1.02rem' }}>
              <TypewriterText text={endingResult.summary} speed={14} />
            </p>

            <div
              className="glass-card"
              style={{
                marginTop: '24px',
                padding: '20px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px'
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>FINAL SCORE</div>
                <div className="font-mono" style={{ fontSize: '1.45rem', fontWeight: 700, color: '#fbbf24' }}>
                  {endingResult.score}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>DETECTIVE RANK</div>
                <div style={{ fontSize: '1.08rem', fontWeight: 700, color: endingResult.rank.color }}>
                  {endingResult.rank.title}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>TIME TAKEN</div>
                <div className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                  {formatTime(endingResult.elapsedSec)}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '26px', flexWrap: 'wrap' }}>
              <button className="btn-gold" onClick={startNewCase}>
                🔄 Play Again
              </button>
              <button className="btn-secondary" onClick={() => setScreen('rank')}>
                🏆 View Rank & Achievements
              </button>
              <button className="btn-secondary" onClick={() => setScreen('home')}>
                🏠 Main Menu
              </button>
            </div>
          </div>
        )}

        {/* CASE FILES SCREEN */}
        {screen === 'casefiles' && (
          <div className="glass-panel animate-in" style={{ maxWidth: '720px', margin: '40px auto', padding: '28px' }}>
            <h2 className="font-display" style={{ fontSize: '1.55rem', color: 'var(--accent-amber)' }}>
              📁 ARCHIVED CASE FILES
            </h2>
            <div className="glass-card" style={{ padding: '18px', marginTop: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                Case #01: {CASE_INFO.subtitle}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
                {CASE_INFO.location} — Victim: {CASE_INFO.victim}
              </p>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '8px' }}>
                Cases Completed: <strong>{meta.completedCases}</strong> • Best Score: <strong>{meta.bestScore}</strong>
              </p>
              <button className="btn-gold" style={{ marginTop: '14px' }} onClick={startNewCase}>
                ▶ Launch Case #01
              </button>
            </div>
            <button className="btn-secondary" style={{ marginTop: '18px' }} onClick={() => setScreen('home')}>
              ← Back to Menu
            </button>
          </div>
        )}

        {/* DETECTIVE RANK & ACHIEVEMENTS */}
        {screen === 'rank' && (
          <div className="glass-panel animate-in" style={{ maxWidth: '780px', margin: '40px auto', padding: '28px' }}>
            <h2 className="font-display" style={{ fontSize: '1.55rem', color: 'var(--accent-amber)' }}>
              🏆 DETECTIVE RANK & ACHIEVEMENTS
            </h2>
            <div className="glass-card" style={{ padding: '18px', marginTop: '16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>CURRENT BEST RANK</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fbbf24' }}>{meta.bestRank}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>HIGHEST SCORE</div>
                <div className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700 }}>{meta.bestScore}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>CASES CLOSED</div>
                <div className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700 }}>{meta.completedCases}</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginTop: '18px' }}>
              {ACHIEVEMENTS.map((ach) => {
                const unlocked = meta.achievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className="glass-card"
                    style={{
                      padding: '14px',
                      opacity: unlocked ? 1 : 0.45,
                      borderColor: unlocked ? 'rgba(245, 158, 11, 0.45)' : undefined
                    }}
                  >
                    <div style={{ fontSize: '1.5rem' }}>{ach.icon}</div>
                    <div style={{ fontWeight: 700, marginTop: '6px' }}>{ach.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      {ach.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="btn-secondary" style={{ marginTop: '20px' }} onClick={() => setScreen('home')}>
              ← Back to Menu
            </button>
          </div>
        )}

        {/* SETTINGS */}
        {screen === 'settings' && (
          <div className="glass-panel animate-in" style={{ maxWidth: '560px', margin: '40px auto', padding: '28px' }}>
            <h2 className="font-display" style={{ fontSize: '1.55rem', color: 'var(--accent-amber)' }}>
              ⚙ SETTINGS
            </h2>

            <div style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Sound Effects & Ambience</span>
                <button className="btn-secondary" onClick={toggleSound}>
                  {muted ? '🔇 Muted' : '🔊 Enabled'}
                </button>
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Storm Rain Ambience</span>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    const next = !rainOn;
                    setRainOn(next);
                    soundEngine.setRainEnabled(next);
                  }}
                >
                  {rainOn ? '🌧️ On' : 'Off'}
                </button>
              </label>

              <label style={{ display: 'grid', gap: '6px' }}>
                <span>Master Volume ({Math.round(volume * 100)}%)</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    soundEngine.setVolume(v);
                  }}
                />
              </label>

              <button
                className="btn-danger"
                onClick={() => {
                  localStorage.removeItem(SAVE_KEY);
                  localStorage.removeItem(META_KEY);
                  localStorage.removeItem(NOTES_KEY);
                  setNotes([]);
                  setMeta({ bestScore: 0, bestRank: '🔰 Rookie Detective', completedCases: 0, achievements: [] });
                }}
              >
                🗑️ Reset All Saved Data
              </button>
            </div>

            <button className="btn-secondary" style={{ marginTop: '22px' }} onClick={() => setScreen('home')}>
              ← Back to Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
