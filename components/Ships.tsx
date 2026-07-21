/**
 * RAID starship art — inline SVG, no external assets.
 * Style: dark hull fill + neon outline + lit cockpit/engine accents,
 * all driven by the CSS var --ec so themes recolor automatically.
 * Player faces up, enemies face down (vertical battlefield).
 */

export type EnemyShape =
  | "dart"
  | "wing"
  | "saucer"
  | "viper"
  | "cruiser"
  | "dreadnought";

export function PlayerShipArt() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {/* swept wings */}
      <path className="svg-hull" d="M60 30 L104 96 L96 104 L60 84 L24 104 L16 96 Z" />
      {/* wing accent strokes */}
      <path className="svg-stroke" d="M64 52 L94 94 M56 52 L26 94" />
      {/* wingtip cannons */}
      <rect className="svg-accent" x="13" y="82" width="4" height="18" rx="2" />
      <rect className="svg-accent" x="103" y="82" width="4" height="18" rx="2" />
      {/* fuselage */}
      <path className="svg-hull" d="M60 2 L68 40 L66 92 L60 104 L54 92 L52 40 Z" />
      {/* canopy */}
      <path className="svg-cockpit" d="M60 26 L65 44 L60 58 L55 44 Z" />
      {/* nose light */}
      <circle className="svg-glow" cx="60" cy="12" r="2.5" />
      {/* engines */}
      <circle className="svg-glow" cx="53" cy="97" r="4" />
      <circle className="svg-glow" cx="67" cy="97" r="4" />
    </svg>
  );
}

const ENEMY_ART: Record<EnemyShape, React.ReactNode> = {
  dart: (
    <>
      {/* rear fins */}
      <path className="svg-hull" d="M70 34 L94 14 L90 42 L71 54 Z" />
      <path className="svg-hull" d="M50 34 L26 14 L30 42 L49 54 Z" />
      {/* fuselage, nose down */}
      <path className="svg-hull" d="M60 114 L74 70 L70 18 L60 8 L50 18 L46 70 Z" />
      <path className="svg-stroke" d="M53 26 L53 64 M67 26 L67 64" />
      <path className="svg-cockpit" d="M60 92 L66 72 L60 58 L54 72 Z" />
      <circle className="svg-glow" cx="53" cy="15" r="3" />
      <circle className="svg-glow" cx="67" cy="15" r="3" />
    </>
  ),
  wing: (
    <>
      {/* twin solar panels */}
      <path className="svg-hull" d="M10 14 L36 28 L36 92 L10 106 Z" />
      <path className="svg-hull" d="M110 14 L84 28 L84 92 L110 106 Z" />
      <path className="svg-stroke" d="M16 24 L30 32 M16 96 L30 88 M104 24 L90 32 M104 96 L90 88" />
      {/* struts */}
      <rect className="svg-hull" x="36" y="56" width="48" height="7" rx="2" />
      {/* ball cockpit */}
      <circle className="svg-hull" cx="60" cy="60" r="17" />
      <circle className="svg-cockpit" cx="60" cy="60" r="7.5" />
      <circle className="svg-glow" cx="60" cy="60" r="2.5" />
    </>
  ),
  saucer: (
    <>
      {/* glass dome */}
      <path className="svg-cockpit" d="M36 60 A24 22 0 0 1 84 60 Z" />
      {/* disc */}
      <ellipse className="svg-hull" cx="60" cy="64" rx="48" ry="15" />
      <path className="svg-stroke" d="M18 60 A46 12 0 0 0 102 60" />
      {/* running lights */}
      <circle className="svg-glow" cx="24" cy="64" r="2.5" />
      <circle className="svg-glow" cx="42" cy="70" r="2.5" />
      <circle className="svg-glow" cx="60" cy="72" r="2.5" />
      <circle className="svg-glow" cx="78" cy="70" r="2.5" />
      <circle className="svg-glow" cx="96" cy="64" r="2.5" />
      {/* tractor emitter, points down */}
      <path className="svg-accent" d="M54 77 L66 77 L60 94 Z" />
    </>
  ),
  viper: (
    <>
      {/* forked claw wings */}
      <path className="svg-hull" d="M54 60 L26 12 L14 20 L40 66 L52 74 Z" />
      <path className="svg-hull" d="M66 60 L94 12 L106 20 L80 66 L68 74 Z" />
      {/* droid head, nose down */}
      <path className="svg-hull" d="M60 46 L72 68 L60 100 L48 68 Z" />
      <path className="svg-cockpit" d="M60 64 L66 74 L60 88 L54 74 Z" />
      <circle className="svg-glow" cx="21" cy="17" r="3" />
      <circle className="svg-glow" cx="99" cy="17" r="3" />
      <circle className="svg-glow" cx="60" cy="72" r="2" />
    </>
  ),
  cruiser: (
    <>
      {/* command bridge */}
      <path className="svg-hull" d="M44 16 L76 16 L72 30 L48 30 Z" />
      {/* broad hull tapering to a prow, nose down */}
      <path className="svg-hull" d="M12 30 L108 30 L100 66 L74 80 L60 96 L46 80 L20 66 Z" />
      <path className="svg-stroke" d="M60 36 L60 90" />
      {/* window band */}
      <rect className="svg-glow" x="30" y="44" width="5" height="4" rx="1" />
      <rect className="svg-glow" x="42" y="44" width="5" height="4" rx="1" />
      <rect className="svg-glow" x="54" y="44" width="5" height="4" rx="1" />
      <rect className="svg-glow" x="66" y="44" width="5" height="4" rx="1" />
      <rect className="svg-glow" x="78" y="44" width="5" height="4" rx="1" />
      <rect className="svg-glow" x="90" y="44" width="5" height="4" rx="1" />
      {/* twin cannons */}
      <rect className="svg-accent" x="31" y="64" width="5" height="20" rx="2" />
      <rect className="svg-accent" x="84" y="64" width="5" height="20" rx="2" />
    </>
  ),
  dreadnought: (
    <>
      {/* wedge hull, prow down */}
      <path className="svg-hull" d="M60 116 L112 20 L8 20 Z" />
      <path className="svg-stroke" d="M60 104 L94 28 L26 28 Z M60 100 L60 30" />
      {/* stern engines */}
      <circle className="svg-glow" cx="32" cy="20" r="3" />
      <circle className="svg-glow" cx="46" cy="20" r="3" />
      <circle className="svg-glow" cx="74" cy="20" r="3" />
      <circle className="svg-glow" cx="88" cy="20" r="3" />
      {/* bridge tower + deflector globes */}
      <rect className="svg-hull" x="48" y="8" width="24" height="12" rx="2" />
      <circle className="svg-glow" cx="45" cy="10" r="3" />
      <circle className="svg-glow" cx="75" cy="10" r="3" />
      {/* city lights */}
      <circle className="svg-glow" cx="48" cy="56" r="1.8" />
      <circle className="svg-glow" cx="72" cy="56" r="1.8" />
      <circle className="svg-glow" cx="40" cy="42" r="1.8" />
      <circle className="svg-glow" cx="80" cy="42" r="1.8" />
      <circle className="svg-glow" cx="54" cy="78" r="1.8" />
      <circle className="svg-glow" cx="66" cy="78" r="1.8" />
    </>
  ),
};

export function EnemyShipArt({ shape }: { shape: EnemyShape }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {ENEMY_ART[shape]}
    </svg>
  );
}
