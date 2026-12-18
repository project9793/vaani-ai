"use client";

import { useMemo } from "react";

// Deterministic bar heights so server and client markup match.
function bars(count, seed = 7) {
  const out = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    out.push(10 + Math.round(r * 26));
  }
  return out;
}

export default function Waveform({ bars_count = 48, playing = false, seed = 7, height = 40 }) {
  const heights = useMemo(() => bars(bars_count, seed), [bars_count, seed]);
  return (
    <div
      className={`wave ${playing ? "playing" : ""}`}
      style={{ height }}
      aria-hidden="true"
    >
      {heights.map((h, i) => (
        <i
          key={i}
          style={{
            height: `${Math.min(h, height - 2)}px`,
            animationDelay: `${(i % 12) * 0.07}s`,
          }}
        />
      ))}
    </div>
  );
}
