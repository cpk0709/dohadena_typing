"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { EngineColors, FXEngine } from "@/lib/fx/engine";
import type { SoundEngine } from "@/lib/fx/audio";

/**
 * Shared effect/audio plumbing owned by the shell, consumed by every mode.
 * Note: no screen shake — full-arena shaking proved dizzying (user feedback);
 * impact is conveyed via particles, per-char jolts, and element animations.
 */
export interface FxBus {
  engine: () => FXEngine | null;
  sound: () => SoundEngine | null;
  flash: (kind: "err" | "boost") => void;
  colors: EngineColors;
  fxScale: number;
  reportCombo: (combo: number) => void;
}

export interface CharEvent {
  char: string;
  correct: boolean;
  combo: number;
  x: number;
  y: number;
  index: number;
}

export interface TypingOptions {
  fx: FxBus;
  initialTarget: string;
  /** Ignore all input (e.g. RAID after game over). Default true. */
  enabled?: boolean;
  /** Built-in per-key effects/sounds. RAID turns this off and drives its own. */
  baseEffects?: boolean;
  /** Combo milestone text/blooms at 5/10/25/50/75/100. Default = baseEffects. */
  milestones?: boolean;
  /** Freeze after completion until Enter (card modes). Default true. */
  holdOnComplete?: boolean;
  /** Fireworks sweep across the line on completion. Default = holdOnComplete. */
  celebrateOnComplete?: boolean;
  onChar?: (e: CharEvent) => void;
  onComplete?: (target: string) => void;
  /** Enter while finished (card modes). */
  onNext?: () => void;
  /** Escape override; default resets the current line. */
  onEscape?: () => void;
}

const MILESTONES: Record<number, string> = {
  5: "NICE ×5",
  10: "RAMPAGE ×10",
  25: "OVERDRIVE",
  50: "GODLIKE ×50",
  75: "UNREAL ×75",
  100: "LEGEND ×100",
};

export function useTyping(options: TypingOptions) {
  const [target, setTarget] = useState(options.initialTarget);
  const [typed, setTyped] = useState("");
  const [finished, setFinished] = useState(false);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [errors, setErrors] = useState(0);
  const [totalKeys, setTotalKeys] = useState(0);
  const [correctKeys, setCorrectKeys] = useState(0);
  const [banked, setBanked] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [, setClock] = useState(0);

  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const opts = useRef(options);
  opts.current = options;
  const st = useRef({ typed, target, finished, combo });
  st.current = { typed, target, finished, combo };

  useEffect(() => {
    opts.current.fx.reportCombo(combo);
  }, [combo]);

  // Live WPM refresh while a session is running.
  useEffect(() => {
    if (startedAt === null || finished || options.enabled === false) return;
    const id = window.setInterval(() => setClock((c) => c + 1), 250);
    return () => window.clearInterval(id);
  }, [startedAt, finished, options.enabled]);

  const setCharRef = useCallback((i: number, el: HTMLSpanElement | null) => {
    charRefs.current[i] = el;
  }, []);

  const charCenter = useCallback((idx: number): { x: number; y: number } => {
    const el = charRefs.current[idx];
    if (el) {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }, []);

  const lineCenter = useCallback((): { x: number; y: number; w: number } => {
    const first = charRefs.current[0]?.getBoundingClientRect();
    const last =
      charRefs.current[st.current.target.length - 1]?.getBoundingClientRect();
    if (first && last) {
      return {
        x: (first.left + last.right) / 2,
        y: (first.top + last.bottom) / 2,
        w: Math.max(last.right - first.left, 200),
      };
    }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2, w: 400 };
  }, []);

  /** Swap in a new target; session stats and combo carry over. */
  const loadTarget = useCallback((next: string) => {
    charRefs.current = [];
    setTarget(next);
    setTyped("");
    setFinished(false);
  }, []);

  /** Retype the current line from scratch (Esc). */
  const resetLine = useCallback(() => {
    setTyped("");
    setFinished(false);
    setCombo(0);
  }, []);

  /** Zero everything (mode entry, new quote, game restart). */
  const resetSession = useCallback(() => {
    setTyped("");
    setFinished(false);
    setCombo(0);
    setMaxCombo(0);
    setErrors(0);
    setTotalKeys(0);
    setCorrectKeys(0);
    setBanked(0);
    setStartedAt(null);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Hidden mobile input: its trusted printable/Backspace keydowns are
      // replayed as synthetic events by the shell's input handler — skip the
      // originals so characters aren't double-counted. Enter/Escape only
      // arrive as trusted keys, so they pass through.
      if (
        e.isTrusted &&
        e.key !== "Enter" &&
        e.key !== "Escape" &&
        (e.target as HTMLElement | null)?.dataset?.ntaMobile !== undefined
      ) {
        return;
      }
      const o = opts.current;
      const s = st.current;
      if (o.enabled === false) return;
      const baseFx = o.baseEffects !== false;
      const milestones = o.milestones ?? baseFx;
      const hold = o.holdOnComplete !== false;

      if (e.key === "Escape") {
        e.preventDefault();
        if (o.onEscape) o.onEscape();
        else resetLine();
        return;
      }
      if (e.key === "Enter") {
        if (s.finished && o.onNext) {
          e.preventDefault();
          o.onNext();
        }
        return;
      }
      if (s.finished) return;

      if (e.key === "Backspace") {
        e.preventDefault();
        setTyped((t) => t.slice(0, -1));
        return;
      }
      if (e.key.length !== 1 || s.typed.length >= s.target.length) return;
      e.preventDefault();

      const idx = s.typed.length;
      const correct = e.key === s.target[idx];
      const { x, y } = charCenter(idx);
      const engine = o.fx.engine();
      const sound = o.fx.sound();

      setStartedAt((prev) => prev ?? performance.now());
      setTotalKeys((n) => n + 1);

      let newCombo: number;
      if (correct) {
        newCombo = s.combo + 1;
        setCombo(newCombo);
        setMaxCombo((m) => Math.max(m, newCombo));
        setCorrectKeys((n) => n + 1);
        if (baseFx) {
          engine?.hitBurst(x, y, newCombo);
          sound?.hit(newCombo);
        }
        if (milestones && MILESTONES[newCombo]) {
          engine?.floatText(x, y - 60, MILESTONES[newCombo], o.fx.colors.hot, 30);
          engine?.orbitBloom(x, y, 10);
          engine?.shockwave(x, y, {
            radius: 140 * o.fx.fxScale,
            width: 3,
            color: o.fx.colors.secondary,
          });
          o.fx.flash("boost");
        }
      } else {
        newCombo = 0;
        if (baseFx) {
          if (s.combo >= 5) {
            engine?.floatText(x, y - 60, "BREAK", o.fx.colors.error, 26);
          }
          engine?.errorBurst(x, y);
          sound?.miss();
          o.fx.flash("err");
        }
        setCombo(0);
        setErrors((n) => n + 1);
      }

      o.onChar?.({ char: e.key, correct, combo: newCombo, x, y, index: idx });

      const newTyped = s.typed + e.key;
      setTyped(newTyped);

      if (newTyped === s.target) {
        setBanked((b) => b + s.target.length);
        if (hold) setFinished(true);
        if (baseFx) sound?.complete();
        if (o.celebrateOnComplete ?? hold) {
          const c = lineCenter();
          engine?.celebrate(c.x, c.y, c.w);
        }
        o.onComplete?.(s.target);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [charCenter, lineCenter, resetLine]);

  let correctPrefix = 0;
  while (
    correctPrefix < typed.length &&
    typed[correctPrefix] === target[correctPrefix]
  ) {
    correctPrefix++;
  }

  const elapsedMin =
    startedAt !== null ? (performance.now() - startedAt) / 60000 : 0;
  const liveChars = banked + (finished ? 0 : correctPrefix);
  const wpm = elapsedMin > 0 ? Math.round(liveChars / 5 / elapsedMin) : 0;
  const accuracy =
    totalKeys > 0 ? Math.round((correctKeys / totalKeys) * 1000) / 10 : 100;

  return {
    target,
    typed,
    finished,
    combo,
    maxCombo,
    errors,
    totalKeys,
    correctPrefix,
    startedAt,
    wpm,
    accuracy,
    setCharRef,
    charCenter,
    lineCenter,
    loadTarget,
    resetLine,
    resetSession,
  };
}

export type Typing = ReturnType<typeof useTyping>;
