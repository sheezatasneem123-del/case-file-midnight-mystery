import React, { useEffect, useState } from 'react';

export default function TypewriterText({ text, speed = 18, className = '' }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    if (!text) return undefined;

    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span
      className={className}
      onClick={() => {
        setDisplayed(text || '');
        setDone(true);
      }}
      title={done ? '' : 'Click to reveal full text'}
      style={{ cursor: done ? 'default' : 'pointer' }}
    >
      {displayed}
      {!done && <span style={{ opacity: 0.7 }}>▌</span>}
    </span>
  );
}
