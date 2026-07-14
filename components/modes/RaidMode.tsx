"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { waveWord } from "@/lib/content/words";
import { translateWord } from "@/lib/content/dictionary";
import type { LangChoice } from "@/lib/i18n";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";

interface Monster {
  emoji: string;
  name: string;
}

const MONSTERS: Monster[] = [
  { emoji: "👾", name: "GLITCH IMP" },
  { emoji: "🤖", name: "STEEL DRONE" },
  { emoji: "🐙", name: "VOID KRAKEN" },
  { emoji: "👹", name: "NEON OGRE" },
  { emoji: "🐲", name: "CYBER DRAKE" },
];
const BOSS: Monster = { emoji: "💀", name: "DEATH.EXE" };

const PLAYER_MAX = 100;
const TYPO_DMG = 8;

type Phase = "fight" | "spawn" | "dead";

function isBossWave(wave: number): boolean {
  return wave % 5 === 0;
}

function monsterMax(wave: number): number {
  const base = 18 + wave * 8;
  return Math.round(isBossWave(wave) ? base * 1.8 : base);
}

function retrigger(el: HTMLElement | null, cls: string): void {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

export default function RaidMode({
  fx,
  lang,
}: {
  fx: FxBus;
  lang: LangChoice;
}) {
  const [wave, setWave] = useState(1);
  const [kills, setKills] = useState(0);
  const [playerHp, setPlayerHp] = useState(PLAYER_MAX);
  const [monsterHp, setMonsterHp] = useState(monsterMax(1));
  const [phase, setPhase] = useState<Phase>("fight");
  const [cycle, setCycle] = useState(0);

  const playerRef = useRef<HTMLDivElement>(null);
  const monsterRef = useRef<HTMLDivElement>(null);
  // Mutable mirrors so damage math never runs inside setState updaters.
  const hpRef = useRef(PLAYER_MAX);
  const mhpRef = useRef(monsterMax(1));
  const wordMissRef = useRef(false);

  const boss = isBossWave(wave);
  const monster = boss ? BOSS : MONSTERS[(wave - 1) % MONSTERS.length];
  const monsterHpMax = monsterMax(wave);
  const attackInterval = Math.max(7 - wave * 0.35, 3);
  const attackDmg = boss ? 18 : 12;

  const rectCenter = (el: HTMLElement | null): { x: number; y: number } => {
    if (el) {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  };

  const die = useCallback(() => {
    setPhase("dead");
    fx.sound()?.gameOver();
    const p = rectCenter(playerRef.current);
    fx.engine()?.explosion(p.x, p.y, 1.3);
  }, [fx]);

  const playerHit = useCallback(
    (dmg: number) => {
      const nhp = Math.max(hpRef.current - dmg, 0);
      hpRef.current = nhp;
      setPlayerHp(nhp);
      const p = rectCenter(playerRef.current);
      fx.engine()?.errorBurst(p.x, p.y);
      fx.engine()?.floatText(p.x, p.y - 70, `-${dmg}`, fx.colors.error, 30);
      fx.sound()?.hurt();
      fx.flash("err");
      retrigger(playerRef.current, "wounded");
      if (nhp <= 0) die();
    },
    [die, fx],
  );

  const typing = useTyping({
    fx,
    initialTarget: "",
    enabled: phase === "fight",
    baseEffects: false,
    holdOnComplete: false,
    celebrateOnComplete: false,
    onChar: (ev) => {
      if (ev.correct) {
        const p = rectCenter(playerRef.current);
        fx.engine()?.beam(p.x, p.y - 8, ev.x, ev.y, fx.colors.primary, 3);
        fx.sound()?.laser(ev.combo);
        retrigger(monsterRef.current, "flinch");
      } else {
        wordMissRef.current = true;
        playerHit(TYPO_DMG);
      }
    },
    onComplete: (word) => {
      const crit = !wordMissRef.current;
      wordMissRef.current = false;
      const dmg = word.length * (crit ? 2 : 1);
      const m = rectCenter(monsterRef.current);
      fx.engine()?.slash(m.x, m.y, crit ? fx.colors.hot : fx.colors.primary, crit ? 60 : 44);
      fx.engine()?.floatText(
        m.x,
        m.y - 90,
        crit ? `CRIT -${dmg}` : `-${dmg}`,
        crit ? fx.colors.hot : fx.colors.primary,
        crit ? 34 : 26,
      );
      fx.sound()?.impact(crit);
      retrigger(playerRef.current, "lunge");
      retrigger(monsterRef.current, "hit");

      const nhp = Math.max(mhpRef.current - dmg, 0);
      mhpRef.current = nhp;
      setMonsterHp(nhp);

      if (nhp <= 0) {
        setPhase("spawn");
        setKills((k) => k + 1);
        fx.engine()?.explosion(m.x, m.y, boss ? 1.7 : 1.1);
        fx.engine()?.floatText(m.x, m.y - 40, "DESTROYED", fx.colors.hot, 32);
        fx.sound()?.explosion();
        fx.flash("boost");
        window.setTimeout(() => {
          const nw = wave + 1;
          const heal = Math.min(hpRef.current + 10, PLAYER_MAX);
          hpRef.current = heal;
          setPlayerHp(heal);
          mhpRef.current = monsterMax(nw);
          setMonsterHp(monsterMax(nw));
          setWave(nw);
          setPhase("fight");
          setCycle((c) => c + 1);
          fx.sound()?.wave();
          typing.loadTarget(waveWord(nw));
        }, 1000);
      } else {
        typing.loadTarget(waveWord(wave));
      }
    },
  });

  useEffect(() => {
    typing.loadTarget(waveWord(1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Monster attack gauge: strikes when the timer elapses, then rearms.
  useEffect(() => {
    if (phase !== "fight") return;
    const id = window.setTimeout(() => {
      retrigger(monsterRef.current, "attack");
      playerHit(attackDmg);
      setCycle((c) => c + 1);
    }, attackInterval * 1000);
    return () => window.clearTimeout(id);
  }, [phase, cycle, attackInterval, attackDmg, playerHit]);

  const restart = useCallback(() => {
    hpRef.current = PLAYER_MAX;
    mhpRef.current = monsterMax(1);
    wordMissRef.current = false;
    setPlayerHp(PLAYER_MAX);
    setMonsterHp(monsterMax(1));
    setWave(1);
    setKills(0);
    setPhase("fight");
    setCycle((c) => c + 1);
    typing.resetSession();
    typing.loadTarget(waveWord(1));
    fx.sound()?.wave();
  }, [fx, typing]);

  useEffect(() => {
    if (phase !== "dead") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") restart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, restart]);

  return (
    <main className="arena raid" data-boss={boss}>
      <div className="raid-top">
        <span className="raid-wave" key={`w-${wave}`}>
          WAVE {wave}
          {boss ? " · BOSS" : ""}
        </span>
        <span className="raid-mini">
          KILLS {kills} · WPM {typing.wpm} · ACC {typing.accuracy}% · COMBO{" "}
          {typing.combo}
        </span>
      </div>

      <div className="battlefield">
        <div className="fighter" ref={playerRef}>
          <div className="ship" />
          <div className="hp-bar">
            <div
              className={`hp-fill player-hp${playerHp <= 30 ? " low" : ""}`}
              style={{ width: `${(playerHp / PLAYER_MAX) * 100}%` }}
            />
          </div>
          <span className="fighter-name">
            YOU · {playerHp}/{PLAYER_MAX}
          </span>
        </div>

        <div className="raid-word">
          {phase === "spawn" ? (
            <div className="wave-banner">WAVE {wave} CLEAR</div>
          ) : (
            <>
              <TypingLine typing={typing} size="lg" />
              {lang !== "none" && typing.target && (
                <p className="raid-vocab">
                  {translateWord(typing.target, lang) ?? "—"}
                </p>
              )}
            </>
          )}
          <p className="hint raid-hint">
            {phase === "dead"
              ? "The arena claims another..."
              : "Type the word to fire — typos and the gauge hurt YOU"}
          </p>
        </div>

        <div
          className={`fighter monster-side${phase === "spawn" ? " dying" : ""}`}
          key={`m-${wave}`}
        >
          <div className="monster-emoji-wrap" ref={monsterRef}>
            <span className="monster-emoji">{monster.emoji}</span>
          </div>
          <div className="hp-bar">
            <div
              className="hp-fill monster-hp"
              style={{ width: `${(monsterHp / monsterHpMax) * 100}%` }}
            />
          </div>
          <div className="gauge">
            {phase === "fight" && (
              <div
                className="gauge-fill"
                key={`g-${cycle}`}
                style={{ animationDuration: `${attackInterval}s` }}
              />
            )}
          </div>
          <span className="fighter-name">
            {monster.name} · {monsterHp}/{monsterHpMax}
          </span>
        </div>
      </div>

      {phase === "dead" && (
        <div className="result-card" role="dialog" aria-label="game over">
          <h2 className="gameover-title">GAME OVER</h2>
          <div className="result-grid">
            <div>
              <span>WAVE</span>
              <strong>{wave}</strong>
            </div>
            <div>
              <span>KILLS</span>
              <strong>{kills}</strong>
            </div>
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
          </div>
          <button type="button" className="next-btn" onClick={restart}>
            RETRY ⏎
          </button>
        </div>
      )}
    </main>
  );
}
