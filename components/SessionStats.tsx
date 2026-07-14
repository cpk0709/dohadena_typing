"use client";

import type { Typing } from "@/lib/useTyping";

export default function SessionStats({ typing }: { typing: Typing }) {
  const { wpm, accuracy, combo, maxCombo, errors } = typing;
  return (
    <section className="stats" aria-label="live stats">
      <div className="stat">
        <span className="stat-label">WPM</span>
        <span className="stat-value">{wpm}</span>
      </div>
      <div className="stat">
        <span className="stat-label">ACCURACY</span>
        <span className="stat-value">{accuracy}%</span>
      </div>
      <div className="stat combo-stat" data-hot={combo >= 10}>
        <span className="stat-label">COMBO</span>
        <span className="stat-value" key={combo}>
          {combo}
        </span>
      </div>
      <div className="stat">
        <span className="stat-label">MAX</span>
        <span className="stat-value">{maxCombo}</span>
      </div>
      <div className="stat">
        <span className="stat-label">MISS</span>
        <span className="stat-value">{errors}</span>
      </div>
    </section>
  );
}
