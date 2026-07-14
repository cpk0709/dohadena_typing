"use client";

import { useEffect, useState } from "react";
import { LESSONS, generateDrill, type Lesson } from "@/lib/content/drills";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";
import SessionStats from "@/components/SessionStats";
import ComboBadge from "@/components/ComboBadge";
import KeyboardGuide from "@/components/KeyboardGuide";

export default function DrillMode({ fx }: { fx: FxBus }) {
  const [lesson, setLesson] = useState<Lesson>(LESSONS[0]);
  const [round, setRound] = useState(1);

  const typing = useTyping({
    fx,
    initialTarget: "",
    holdOnComplete: false,
    celebrateOnComplete: false,
    onComplete: () => {
      setRound((r) => r + 1);
      const c = typing.lineCenter();
      fx.engine()?.floatText(c.x, c.y - 70, "ROUND CLEAR", fx.colors.hot, 26);
      fx.engine()?.shockwave(c.x, c.y, {
        radius: 120 * fx.fxScale,
        width: 3,
        color: fx.colors.secondary,
      });
      typing.loadTarget(generateDrill(lesson));
    },
  });

  // Drills are random — generate client-side only to keep SSR deterministic.
  useEffect(() => {
    typing.loadTarget(generateDrill(LESSONS[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectLesson = (l: Lesson) => {
    setLesson(l);
    setRound(1);
    typing.resetSession();
    typing.loadTarget(generateDrill(l));
  };

  const nextChar =
    !typing.finished && typing.typed.length < typing.target.length
      ? typing.target[typing.typed.length]
      : null;

  return (
    <>
      <SessionStats typing={typing} />
      <main className="arena">
        <ComboBadge combo={typing.combo} />
        <div className="selector">
          {LESSONS.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`chip${l.id === lesson.id ? " active" : ""}`}
              onClick={() => selectLesson(l)}
            >
              {l.title}
            </button>
          ))}
        </div>
        <p className="mode-note">
          {lesson.desc} · ROUND {round}
        </p>
        <TypingLine typing={typing} size="lg" />
        <KeyboardGuide nextChar={nextChar} />
        <p className="hint">
          Follow the glowing key with the matching finger — ESC resets the line
        </p>
      </main>
    </>
  );
}
