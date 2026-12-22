import React, { useMemo } from 'react';

export default function RainBackdrop() {
  const drops = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 2.4 + (i % 5) * 1.3) % 100}%`,
        duration: `${0.75 + (i % 7) * 0.14}s`,
        delay: `${(i % 9) * 0.18}s`
      })),
    []
  );

  return (
    <>
      <div className="rain-overlay" aria-hidden="true">
        {drops.map((d) => (
          <div
            key={d.id}
            className="rain-drop"
            style={{
              left: d.left,
              animationDuration: d.duration,
              animationDelay: d.delay
            }}
          />
        ))}
      </div>
      <div className="lightning-flash" aria-hidden="true" />
    </>
  );
}
