"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FXEngine, type EngineColors } from "@/lib/fx/engine";
import { SoundEngine } from "@/lib/fx/audio";
import type { FxBus } from "@/lib/useTyping";
import { LANG_OPTIONS, type LangChoice } from "@/lib/i18n";
import DrillMode from "@/components/modes/DrillMode";
import WordsMode from "@/components/modes/WordsMode";
import QuotesMode from "@/components/modes/QuotesMode";
import LongformMode from "@/components/modes/LongformMode";
import RaidMode from "@/components/modes/RaidMode";

interface Theme {
  id: string;
  label: string;
  colors: EngineColors;
}

const THEMES: Theme[] = [
  {
    id: "neon",
    label: "NEON",
    colors: { primary: "#22d3ee", secondary: "#e879f9", hot: "#fde047", error: "#f43f5e" },
  },
  {
    id: "volt",
    label: "VOLT",
    colors: { primary: "#a3e635", secondary: "#34d399", hot: "#fef08a", error: "#fb7185" },
  },
  {
    id: "ember",
    label: "EMBER",
    colors: { primary: "#fb923c", secondary: "#f472b6", hot: "#fde68a", error: "#e11d48" },
  },
  {
    id: "pulse",
    label: "PULSE",
    colors: { primary: "#818cf8", secondary: "#22d3ee", hot: "#f0abfc", error: "#fb7185" },
  },
];

type ModeId = "drill" | "words" | "quotes" | "long" | "raid";

const MODES: { id: ModeId; label: string; desc: string }[] = [
  { id: "drill", label: "DRILL", desc: "손가락 위치 교정 · 화상 키보드 가이드" },
  { id: "words", label: "WORDS", desc: "단어 반사속도 · 끊김 없는 연속 세트" },
  { id: "quotes", label: "QUOTES", desc: "명언 · 영화 대사 타이핑" },
  { id: "long", label: "LONGFORM", desc: "고전 소설 도입부 장문 타이핑" },
  { id: "raid", label: "RAID", desc: "타이핑 전투 게임 · 몬스터를 물리쳐라" },
];

export default function TypingArena() {
  const [mode, setMode] = useState<ModeId>("quotes");
  const [lang, setLang] = useState<LangChoice>("none");
  const [themeIdx, setThemeIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [fxLevel, setFxLevel] = useState(80);
  const [combo, setCombo] = useState(0);

  const theme = THEMES[themeIdx];
  const overdrive = combo >= 25;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<FXEngine | null>(null);
  const soundRef = useRef<SoundEngine | null>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const engine = new FXEngine(canvasRef.current);
    engineRef.current = engine;
    soundRef.current = new SoundEngine();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFxLevel(25);
    }
    const savedLang = window.localStorage.getItem("nta-lang");
    if (savedLang && LANG_OPTIONS.some((l) => l.id === savedLang)) {
      setLang(savedLang as LangChoice);
    }
    return () => engine.destroy();
  }, []);

  useEffect(() => {
    window.localStorage.setItem("nta-lang", lang);
  }, [lang]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.colors = theme.colors;
  }, [theme]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.intensity = (fxLevel / 100) * 1.5;
  }, [fxLevel]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.overdrive = overdrive;
  }, [overdrive]);

  useEffect(() => {
    if (soundRef.current) soundRef.current.enabled = soundOn;
  }, [soundOn]);

  const flash = useCallback((kind: "err" | "boost") => {
    const el = flashRef.current;
    if (!el) return;
    el.classList.remove("flash-err", "flash-boost");
    void el.offsetWidth;
    el.classList.add(kind === "err" ? "flash-err" : "flash-boost");
  }, []);

  // Stable identity: the shell re-renders on every reported combo change,
  // and mode effects (e.g. RAID's attack timer) depend on fxBus-derived
  // callbacks — a fresh object each render would reset them per keystroke.
  const fxBus: FxBus = useMemo(
    () => ({
      engine: () => engineRef.current,
      sound: () => soundRef.current,
      flash,
      colors: theme.colors,
      fxScale: fxLevel / 100,
      reportCombo: setCombo,
    }),
    [flash, theme, fxLevel],
  );

  const activeMode = MODES.find((m) => m.id === mode)!;

  return (
    <div className="stage" data-theme={theme.id} data-overdrive={overdrive}>
      <div className="bg-grid" aria-hidden />
      <div className="bg-aurora" aria-hidden>
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="bg-radar" aria-hidden />
      <div className="bg-scanlines" aria-hidden />
      <div className="bg-noise" aria-hidden />
      <canvas ref={canvasRef} className="fx-canvas" aria-hidden />
      <div ref={flashRef} className="flash-layer" aria-hidden />

      <div className="shake-host">
        <header className="topbar">
          <h1 className="logo">
            NEON<span> TYPE </span>ARENA
          </h1>
          <div className="controls">
            <select
              className="chip lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as LangChoice)}
              aria-label="translation language"
            >
              {LANG_OPTIONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="chip"
              onClick={() => setThemeIdx((i) => (i + 1) % THEMES.length)}
            >
              ◈ {theme.label}
            </button>
            <button
              type="button"
              className="chip"
              onClick={() => setSoundOn((s) => !s)}
              aria-pressed={soundOn}
            >
              {soundOn ? "♪ SOUND ON" : "✕ SOUND OFF"}
            </button>
          </div>
        </header>

        <p className="tagline">
          TYPE LIKE <em>THUNDER.</em>
        </p>

        <nav className="mode-tabs" aria-label="modes">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`mode-tab${m.id === mode ? " active" : ""}`}
              onClick={() => setMode(m.id)}
              title={m.desc}
            >
              {m.label}
            </button>
          ))}
        </nav>
        <p className="sub">{activeMode.desc}</p>

        <div className="mode-body" key={mode}>
          {mode === "drill" && <DrillMode fx={fxBus} />}
          {mode === "words" && <WordsMode fx={fxBus} lang={lang} />}
          {mode === "quotes" && <QuotesMode fx={fxBus} lang={lang} />}
          {mode === "long" && <LongformMode fx={fxBus} lang={lang} />}
          {mode === "raid" && <RaidMode fx={fxBus} lang={lang} />}
        </div>

        <footer className="bottombar">
          <label className="fx-control">
            <span>FX INTENSITY</span>
            <input
              type="range"
              min={0}
              max={100}
              value={fxLevel}
              onChange={(e) => setFxLevel(Number(e.target.value))}
            />
            <span className="fx-value">{fxLevel}%</span>
          </label>
          <span className="sys">
            SYS.OK — {overdrive ? "OVERDRIVE ENGAGED" : "ARENA READY"}
          </span>
        </footer>
      </div>
    </div>
  );
}
