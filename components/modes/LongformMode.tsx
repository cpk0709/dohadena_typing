"use client";

import { useState } from "react";
import { PASSAGES, type Passage } from "@/lib/content/longform";
import type { LangChoice } from "@/lib/i18n";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";
import SessionStats from "@/components/SessionStats";
import ComboBadge from "@/components/ComboBadge";

export default function LongformMode({
  fx,
  lang,
}: {
  fx: FxBus;
  lang: LangChoice;
}) {
  const [passage, setPassage] = useState<Passage>(PASSAGES[0]);

  const typing = useTyping({
    fx,
    initialTarget: PASSAGES[0].text,
    onNext: () => {
      const idx = PASSAGES.findIndex((p) => p.id === passage.id);
      selectPassage(PASSAGES[(idx + 1) % PASSAGES.length]);
    },
  });

  const selectPassage = (p: Passage) => {
    setPassage(p);
    typing.resetSession();
    typing.loadTarget(p.text);
  };

  const progress =
    (typing.correctPrefix / Math.max(typing.target.length, 1)) * 100;

  return (
    <>
      <SessionStats typing={typing} />
      <main className="arena">
        <ComboBadge combo={typing.combo} />
        <div className="selector">
          {PASSAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip${p.id === passage.id ? " active" : ""}`}
              onClick={() => selectPassage(p)}
            >
              {p.title}
            </button>
          ))}
        </div>
        <p className="mode-note">
          {passage.title} — {passage.author}
        </p>
        <TypingLine typing={typing} size="sm" align="left" />
        {lang !== "none" && (
          <p className="translation-block">{passage.tr[lang]}</p>
        )}
        <div className="progress">
          <div className="progress-beam" style={{ width: `${progress}%` }} />
        </div>
        <p className="hint">
          {typing.finished
            ? "Press ENTER for the next passage"
            : `${Math.round(progress)}% · ${typing.target.length - typing.correctPrefix} chars left`}
        </p>

        {typing.finished && (
          <div className="result-card" role="dialog" aria-label="result">
            <h2>PASSAGE CLEARED</h2>
            <p className="result-quote">
              {passage.title} — {passage.author}
            </p>
            <div className="result-grid">
              <div>
                <span>WPM</span>
                <strong>{typing.wpm}</strong>
              </div>
              <div>
                <span>ACCURACY</span>
                <strong>{typing.accuracy}%</strong>
              </div>
              <div>
                <span>MAX COMBO</span>
                <strong>{typing.maxCombo}</strong>
              </div>
              <div>
                <span>MISSES</span>
                <strong>{typing.errors}</strong>
              </div>
            </div>
            <button
              type="button"
              className="next-btn"
              onClick={() => {
                const idx = PASSAGES.findIndex((p) => p.id === passage.id);
                selectPassage(PASSAGES[(idx + 1) % PASSAGES.length]);
              }}
            >
              NEXT PASSAGE ⏎
            </button>
          </div>
        )}
      </main>
    </>
  );
}
