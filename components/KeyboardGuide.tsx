"use client";

import {
  FINGER_LABELS,
  KEY_FINGER,
  KEY_ROWS,
  type FingerId,
} from "@/lib/content/drills";

interface FingerRect {
  id: FingerId;
  x: number;
  y: number;
  w: number;
  h: number;
}

// Left-hand geometry (fingers pointing up at the keyboard).
// The right hand reuses it mirrored, with finger ids swapped.
const LEFT_FINGERS: FingerRect[] = [
  { id: "lp", x: 4, y: 36, w: 17, h: 46 },
  { id: "lr", x: 26, y: 16, w: 18, h: 66 },
  { id: "lm", x: 49, y: 8, w: 18, h: 74 },
  { id: "li", x: 72, y: 18, w: 18, h: 64 },
];

const RIGHT_FINGERS: FingerRect[] = [
  { id: "rp", x: 4, y: 36, w: 17, h: 46 },
  { id: "rr", x: 26, y: 16, w: 18, h: 66 },
  { id: "rm", x: 49, y: 8, w: 18, h: 74 },
  { id: "ri", x: 72, y: 18, w: 18, h: 64 },
];

/** Subtle neon hand silhouette; the finger for the next key lights up. */
function Hand({
  mirror,
  finger,
}: {
  mirror?: boolean;
  finger: FingerId | null;
}) {
  const fingers = mirror ? RIGHT_FINGERS : LEFT_FINGERS;
  return (
    <svg viewBox="0 0 130 122" className="hand" aria-hidden>
      <g transform={mirror ? "scale(-1,1) translate(-130,0)" : undefined}>
        {fingers.map((f) => (
          <rect
            key={f.id}
            className={`hf f-${f.id}${finger === f.id ? " on" : ""}`}
            x={f.x}
            y={f.y}
            width={f.w}
            height={f.h}
            rx={f.w / 2}
          />
        ))}
        {/* Thumb rotation lives on a wrapper <g> so the CSS lift animation
            on the rect doesn't override the SVG transform. */}
        <g transform="rotate(-38 104 70)">
          <rect
            className={`hf f-th${finger === "th" ? " on" : ""}`}
            x={96}
            y={62}
            width={16}
            height={44}
            rx={8}
          />
        </g>
        <rect className="hand-palm" x={6} y={78} width={88} height={42} rx={18} />
      </g>
    </svg>
  );
}

/**
 * On-screen keyboard for DRILL mode. Keys are colored by the finger that
 * should press them; the next expected key pulses and the matching finger
 * on the hand silhouettes below lights up.
 */
export default function KeyboardGuide({ nextChar }: { nextChar: string | null }) {
  const next = nextChar?.toLowerCase() ?? null;
  const finger: FingerId | null = next ? (KEY_FINGER[next] ?? null) : null;

  return (
    <div className="kb-wrap" aria-hidden>
      <div className="kb-finger">
        {finger ? (
          <>
            <span className={`kb-finger-dot f-${finger}`} />
            {FINGER_LABELS[finger]}
            <span className="kb-finger-key">
              {next === " " ? "SPACE" : next?.toUpperCase()}
            </span>
          </>
        ) : (
          "—"
        )}
      </div>
      <div className="kb">
        {KEY_ROWS.map((row, r) => (
          <div className="kb-row" key={r}>
            {row.map((key) => (
              <span
                key={key}
                className={`kb-key f-${KEY_FINGER[key]}${key === next ? " next" : ""}`}
              >
                {key === ";" ? ";" : key.toUpperCase()}
              </span>
            ))}
          </div>
        ))}
        <div className="kb-row">
          <span className={`kb-key kb-space f-th${next === " " ? " next" : ""}`}>
            SPACE
          </span>
        </div>
      </div>
      <div className="kb-hands">
        <Hand finger={finger} />
        <Hand mirror finger={finger} />
      </div>
      <div className="kb-legend">
        {(["lp", "lr", "lm", "li", "th", "ri", "rm", "rr", "rp"] as FingerId[]).map(
          (f) => (
            <span key={f} className="kb-legend-item">
              <span className={`kb-finger-dot f-${f}`} />
              {FINGER_LABELS[f]}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
