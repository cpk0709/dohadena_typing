"use client";

import { useEffect, useState } from "react";
import { wordLine, type WordTier } from "@/lib/content/words";
import { translateWord } from "@/lib/content/dictionary";
import type { LangChoice } from "@/lib/i18n";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";
import SessionStats from "@/components/SessionStats";
import ComboBadge from "@/components/ComboBadge";

const TIERS: { id: WordTier; label: string }[] = [
  { id: "easy", label: "EASY" },
  { id: "medium", label: "MEDIUM" },
  { id: "hard", label: "HARD" },
  { id: "mix", label: "MIX" },
];

const WORDS_PER_SET = 10;

export default function WordsMode({
  fx,
  lang,
}: {
  fx: FxBus;
  lang: LangChoice;
}) {
  const [tier, setTier] = useState<WordTier>("mix");
  const [sets, setSets] = useState(0);

  const typing = useTyping({
    fx,
    initialTarget: "",
    holdOnComplete: false,
    celebrateOnComplete: false,
    onComplete: () => {
      setSets((s) => s + 1);
      const c = typing.lineCenter();
      fx.engine()?.floatText(c.x, c.y - 70, "SET CLEAR", fx.colors.hot, 30);
      fx.engine()?.explosion(c.x, c.y, 0.5);
      typing.loadTarget(wordLine(tier, WORDS_PER_SET));
    },
  });

  useEffect(() => {
    typing.loadTarget(wordLine("mix", WORDS_PER_SET));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectTier = (t: WordTier) => {
    setTier(t);
    typing.loadTarget(wordLine(t, WORDS_PER_SET));
  };

  return (
    <>
      <SessionStats typing={typing} />
      <main className="arena">
        <ComboBadge combo={typing.combo} />
        <div className="selector">
          {TIERS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`chip${t.id === tier ? " active" : ""}`}
              onClick={() => selectTier(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="mode-note">
          SETS CLEARED {sets} — new words load instantly, keep the flow
        </p>
        <TypingLine typing={typing} />
        {lang !== "none" && typing.target && (
          <div className="vocab-strip" aria-label="translations">
            {typing.target.split(" ").map((w, i) => {
              const cur =
                !typing.finished &&
                typing.target.slice(0, typing.typed.length).split(" ").length -
                  1 ===
                  i;
              return (
                <span key={i} className={`vocab${cur ? " cur" : ""}`}>
                  {w} <em>{translateWord(w, lang) ?? "—"}</em>
                </span>
              );
            })}
          </div>
        )}
        <div className="progress">
          <div
            className="progress-beam"
            style={{
              width: `${(typing.correctPrefix / Math.max(typing.target.length, 1)) * 100}%`,
            }}
          />
        </div>
        <p className="hint">
          {typing.correctPrefix < typing.typed.length
            ? "Backspace to fix the red characters"
            : "Finish the set to detonate — ESC resets the line"}
        </p>
      </main>
    </>
  );
}
