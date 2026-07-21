"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { waveWord } from "@/lib/content/words";
import { translateWord } from "@/lib/content/dictionary";
import type { LangChoice } from "@/lib/i18n";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";
import { PlayerShipArt, EnemyShipArt, type EnemyShape } from "@/components/Ships";

interface EnemyShip {
  shape: EnemyShape;
  name: string;
}

const ENEMIES: EnemyShip[] = [
  { shape: "dart", name: "DART SCOUT" },
  { shape: "wing", name: "TWIN FIGHTER" },
  { shape: "saucer", name: "ION SAUCER" },
  { shape: "viper", name: "VOID VIPER" },
  { shape: "cruiser", name: "PLASMA CRUISER" },
];
const BOSS: EnemyShip = { shape: "dreadnought", name: "DREADNOUGHT.EXE" };

const PLAYER_MAX = 100;
const TYPO_DMG = 8;

type Phase = "ready" | "fight" | "spawn" | "dead";

function isBossWave(wave: number): boolean {
  return wave % 5 === 0;
}

function enemyMax(wave: number): number {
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
  const [enemyHp, setEnemyHp] = useState(enemyMax(1));
  const [phase, setPhase] = useState<Phase>("ready");
  const [cycle, setCycle] = useState(0);

  const playerRef = useRef<HTMLDivElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const enemyRef = useRef<HTMLDivElement>(null);
  // Mutable mirrors so damage math never runs inside setState updaters.
  const hpRef = useRef(PLAYER_MAX);
  const ehpRef = useRef(enemyMax(1));
  const wordMissRef = useRef(false);

  const boss = isBossWave(wave);
  const enemy = boss ? BOSS : ENEMIES[(wave - 1) % ENEMIES.length];
  const enemyHpMax = enemyMax(wave);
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
    enabled: phase === "fight" || phase === "ready",
    baseEffects: false,
    holdOnComplete: false,
    celebrateOnComplete: false,
    onChar: (ev) => {
      // The raid stays idle until the first keystroke arms the enemy.
      if (phase === "ready") setPhase("fight");
      if (ev.correct) {
        const engine = fx.engine();
        const ship = shipRef.current?.getBoundingClientRect();
        const p = rectCenter(shipRef.current ?? playerRef.current);
        // Alternate wingtip cannons; lasers rake across the enemy hull.
        const side = ev.index % 2 === 0 ? -1 : 1;
        const mx = ship ? p.x + side * ship.width * 0.34 : p.x;
        const my = ship ? ship.top + ship.height * 0.6 : p.y;
        const e = rectCenter(enemyRef.current);
        const tx = e.x + (Math.random() - 0.5) * 44;
        const ty = e.y + (Math.random() - 0.5) * 28;
        const heat = Math.min(ev.combo / 25, 1);
        engine?.beam(mx, my, tx, ty, fx.colors.primary, 3 + heat * 2);
        engine?.shockwave(tx, ty, {
          radius: 26 + heat * 26,
          width: 2,
          color: fx.colors.primary,
        });
        if (ev.combo >= 10 && ev.combo % 5 === 0) {
          engine?.slash(tx, ty, fx.colors.secondary, 26);
        }
        fx.sound()?.laser(ev.combo);
        retrigger(shipRef.current, "fire");
        retrigger(enemyRef.current, "flinch");
      } else {
        wordMissRef.current = true;
        retrigger(shipRef.current, "overload");
        playerHit(TYPO_DMG);
      }
    },
    onComplete: (word) => {
      const crit = !wordMissRef.current;
      wordMissRef.current = false;
      const dmg = word.length * (crit ? 2 : 1);
      const m = rectCenter(enemyRef.current);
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
      retrigger(enemyRef.current, "hit");

      const nhp = Math.max(ehpRef.current - dmg, 0);
      ehpRef.current = nhp;
      setEnemyHp(nhp);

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
          ehpRef.current = enemyMax(nw);
          setEnemyHp(enemyMax(nw));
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

  // Enemy attack gauge: strikes when the timer elapses, then rearms.
  useEffect(() => {
    if (phase !== "fight") return;
    const id = window.setTimeout(() => {
      retrigger(enemyRef.current, "attack");
      playerHit(attackDmg);
      setCycle((c) => c + 1);
    }, attackInterval * 1000);
    return () => window.clearTimeout(id);
  }, [phase, cycle, attackInterval, attackDmg, playerHit]);

  const restart = useCallback(() => {
    hpRef.current = PLAYER_MAX;
    ehpRef.current = enemyMax(1);
    wordMissRef.current = false;
    setPlayerHp(PLAYER_MAX);
    setEnemyHp(enemyMax(1));
    setWave(1);
    setKills(0);
    setPhase("ready");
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
    <main className="arena raid" data-boss={boss} data-warp={phase === "spawn"}>
      <div className="starfield" aria-hidden>
        <i className="sf sf-far" />
        <i className="sf sf-near" />
        <i className="sf sf-warp" />
      </div>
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
        <div
          className={`fighter enemy-side${phase === "spawn" ? " dying" : ""}`}
          key={`m-${wave}`}
        >
          <div className="enemy-wrap" ref={enemyRef}>
            <div className={`eship eship--${enemy.shape}`}>
              <EnemyShipArt shape={enemy.shape} />
            </div>
          </div>
          <div className="hp-bar">
            <div
              className="hp-fill enemy-hp"
              style={{ width: `${(enemyHp / enemyHpMax) * 100}%` }}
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
            {enemy.name} · {enemyHp}/{enemyHpMax}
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
              ? "Your fighter drifts into the void..."
              : phase === "ready"
                ? "Type the first letter to engage — the enemy holds fire until you do"
                : "Type the word to fire lasers — typos and the charge gauge damage YOUR ship"}
          </p>
        </div>

        <div className="fighter" ref={playerRef}>
          <div className="ship-wrap" ref={shipRef}>
            <div className="ship">
              <PlayerShipArt />
            </div>
          </div>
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
      </div>

      {phase === "dead" && (
        <div className="result-card" role="dialog" aria-label="game over">
          <h2 className="gameover-title">SHIP LOST</h2>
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
