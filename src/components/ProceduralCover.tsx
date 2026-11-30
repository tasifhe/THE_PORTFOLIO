import React from "react";

/**
 * Deterministic generative cover for projects without screenshots: the same
 * density-field grid as the hero, seeded by the project slug so every project
 * gets its own pattern (and the same one on every render / server + client).
 */
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLS = 16;
const ROWS = 10;
const CELL = 20;

export function ProceduralCover({ seed, label }: { seed: string; label: string }) {
  const rand = rng(hash(seed));
  const fx = 0.15 + rand() * 0.35;
  const fy = 0.15 + rand() * 0.35;
  const phase = rand() * Math.PI * 2;
  // A "hot spot" where lines glow brighter, placed differently per project.
  const hx = 3 + rand() * (COLS - 6);
  const hy = 2 + rand() * (ROWS - 4);

  const marks: React.ReactNode[] = [];
  for (let i = 0; i < COLS; i++) {
    for (let j = 0; j < ROWS; j++) {
      const v = Math.sin(i * fx + phase) + Math.cos(j * fy + phase * 0.7) + (rand() - 0.5) * 0.6;
      const d = Math.hypot(i - hx, j - hy);
      const glow = Math.max(0, 1 - d / 7);
      const o = (0.12 + glow * 0.75).toFixed(2);
      const x = i * CELL;
      const y = j * CELL;
      if (v > 0.55) {
        marks.push(<line key={`${i}-${j}`} x1={x} y1={y + CELL / 2} x2={x + CELL} y2={y + CELL / 2} strokeOpacity={o} />);
      } else if (v < -0.55) {
        marks.push(<line key={`${i}-${j}`} x1={x + CELL / 2} y1={y} x2={x + CELL / 2} y2={y + CELL} strokeOpacity={o} />);
      } else if (glow > 0.45) {
        marks.push(<rect key={`${i}-${j}`} x={x + CELL / 2 - 1.5} y={y + CELL / 2 - 1.5} width={3} height={3} fillOpacity={o} stroke="none" />);
      }
    }
  }

  return (
    <div className="procedural-cover" aria-hidden="true">
      <svg viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} preserveAspectRatio="xMidYMid slice">
        <g stroke="var(--accent-gold)" fill="var(--accent-gold)" strokeWidth={1}>
          {marks}
        </g>
      </svg>
      <span className="procedural-cover-label">{label}</span>
    </div>
  );
}
