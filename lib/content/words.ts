export type WordTier = "easy" | "medium" | "hard" | "mix";

export const EASY_WORDS = [
  "the", "and", "for", "are", "but", "not", "you", "all", "can", "day",
  "get", "has", "him", "his", "how", "man", "new", "now", "old", "see",
  "two", "way", "who", "boy", "did", "its", "let", "put", "say", "she",
  "too", "use", "run", "sky", "sun", "map", "key", "arm", "leg", "eye",
  "code", "game", "time", "work", "life", "play", "mind", "fire", "wind",
  "star", "moon", "road", "city", "fast", "jump", "kick", "rush", "bolt",
  "dash", "glow", "neon", "wave", "beam", "hero", "wolf", "iron", "gold",
  "dark", "wild", "blue", "rain", "snow", "leaf", "rock", "sand", "ship",
];

export const MEDIUM_WORDS = [
  "about", "after", "again", "break", "bring", "catch", "chase", "dance",
  "dream", "earth", "faith", "flash", "ghost", "giant", "glory", "grace",
  "heart", "house", "laser", "light", "magic", "money", "music", "night",
  "ocean", "power", "quick", "radio", "rapid", "shine", "smoke", "sound",
  "space", "speed", "spark", "storm", "style", "sweet", "thing", "think",
  "arena", "blade", "brave", "charm", "cloud", "comet", "crown", "cyber",
  "orbit", "pixel", "pulse", "raven", "river", "robot", "shade", "steel",
  "tiger", "torch", "vapor", "vivid", "arrow", "ember", "flame", "frost",
  "bright", "carbon", "cosmic", "danger", "dragon", "energy", "engine",
  "falcon", "flight", "forest", "future", "galaxy", "hunter", "impact",
  "jungle", "knight", "legend", "meteor", "nebula", "photon", "planet",
  "plasma", "rocket", "shadow", "signal", "silver", "sprint", "static",
  "strike", "temple", "turbo", "vector", "violet", "vortex", "winter",
];

export const HARD_WORDS = [
  "amazing", "balance", "believe", "capture", "champion", "computer",
  "courage", "crystal", "destiny", "diamond", "digital", "dynamic",
  "eclipse", "electric", "emerald", "fortune", "freedom", "genesis",
  "gravity", "harmony", "horizon", "infinity", "journey", "keyboard",
  "lightning", "machine", "midnight", "monster", "mystery", "network",
  "overdrive", "particle", "phantom", "phoenix", "quantum", "rainbow",
  "reaction", "sapphire", "starlight", "supernova", "thunder", "tornado",
  "twilight", "ultimate", "universe", "velocity", "victory", "voltage",
  "warrior", "wildfire",
];

const POOLS: Record<Exclude<WordTier, "mix">, string[]> = {
  easy: EASY_WORDS,
  medium: MEDIUM_WORDS,
  hard: HARD_WORDS,
};

function sample<T>(pool: T[]): T {
  return pool[Math.floor(Math.random() * pool.length)];
}

/** Random word from a tier ("mix" draws across all tiers). */
export function randomWord(tier: WordTier): string {
  if (tier === "mix") {
    const pools = [EASY_WORDS, MEDIUM_WORDS, HARD_WORDS];
    return sample(pools[Math.floor(Math.random() * pools.length)]);
  }
  return sample(POOLS[tier]);
}

/** A line of `count` distinct random words joined by single spaces. */
export function wordLine(tier: WordTier, count: number): string {
  const seen = new Set<string>();
  while (seen.size < count) {
    seen.add(randomWord(tier));
  }
  return [...seen].join(" ");
}

/** RAID: tier scales with wave number. */
export function waveWord(wave: number): string {
  if (wave <= 2) return randomWord("easy");
  if (wave <= 5) return randomWord("medium");
  return randomWord(Math.random() < 0.45 ? "hard" : "medium");
}
