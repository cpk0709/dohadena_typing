export interface Lesson {
  id: string;
  title: string;
  desc: string;
  keys: string[];
  mixHome?: boolean;
  groupLen: [number, number];
  groups: number;
}

export const LESSONS: Lesson[] = [
  {
    id: "anchor",
    title: "HOME ANCHOR",
    desc: "Index fingers rest on F and J. Feel the bumps.",
    keys: ["f", "j"],
    groupLen: [3, 3],
    groups: 8,
  },
  {
    id: "home",
    title: "HOME ROW",
    desc: "All eight fingers on the home row.",
    keys: ["a", "s", "d", "f", "j", "k", "l", ";"],
    groupLen: [3, 4],
    groups: 8,
  },
  {
    id: "top",
    title: "TOP ROW",
    desc: "Reach up without leaving home position.",
    keys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    mixHome: true,
    groupLen: [3, 4],
    groups: 8,
  },
  {
    id: "bottom",
    title: "BOTTOM ROW",
    desc: "Curl down, then snap back to home.",
    keys: ["z", "x", "c", "v", "b", "n", "m"],
    mixHome: true,
    groupLen: [3, 4],
    groups: 8,
  },
  {
    id: "all",
    title: "ALL KEYS",
    desc: "Every letter, random order. Trust your fingers.",
    keys: "abcdefghijklmnopqrstuvwxyz".split(""),
    groupLen: [3, 5],
    groups: 8,
  },
];

const HOME_KEYS = ["a", "s", "d", "f", "j", "k", "l", ";"];

export function generateDrill(lesson: Lesson): string {
  const pool = lesson.mixHome ? [...lesson.keys, ...HOME_KEYS] : lesson.keys;
  const groups: string[] = [];
  for (let g = 0; g < lesson.groups; g++) {
    const len =
      lesson.groupLen[0] +
      Math.floor(Math.random() * (lesson.groupLen[1] - lesson.groupLen[0] + 1));
    let group = "";
    for (let i = 0; i < len; i++) {
      group += pool[Math.floor(Math.random() * pool.length)];
    }
    groups.push(group);
  }
  return groups.join(" ");
}

/* ------------------------------------------------- finger map / keyboard */

export type FingerId =
  | "lp" | "lr" | "lm" | "li"
  | "ri" | "rm" | "rr" | "rp"
  | "th";

export const FINGER_LABELS: Record<FingerId, string> = {
  lp: "LEFT PINKY",
  lr: "LEFT RING",
  lm: "LEFT MIDDLE",
  li: "LEFT INDEX",
  ri: "RIGHT INDEX",
  rm: "RIGHT MIDDLE",
  rr: "RIGHT RING",
  rp: "RIGHT PINKY",
  th: "THUMB",
};

export const KEY_ROWS: string[][] = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

export const KEY_FINGER: Record<string, FingerId> = {
  q: "lp", a: "lp", z: "lp",
  w: "lr", s: "lr", x: "lr",
  e: "lm", d: "lm", c: "lm",
  r: "li", f: "li", v: "li", t: "li", g: "li", b: "li",
  y: "ri", h: "ri", n: "ri", u: "ri", j: "ri", m: "ri",
  i: "rm", k: "rm", ",": "rm",
  o: "rr", l: "rr", ".": "rr",
  p: "rp", ";": "rp", "/": "rp",
  " ": "th",
};
