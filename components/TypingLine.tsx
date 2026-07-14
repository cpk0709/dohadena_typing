"use client";

import type { Typing } from "@/lib/useTyping";

interface Token {
  chars: { ch: string; idx: number }[];
  isSpace: boolean;
}

/** Group chars into word/space tokens so lines only wrap between words. */
function tokenize(target: string): Token[] {
  const tokens: Token[] = [];
  let word: Token | null = null;
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (ch === " ") {
      word = null;
      tokens.push({ chars: [{ ch, idx: i }], isSpace: true });
    } else {
      if (!word) {
        word = { chars: [], isSpace: false };
        tokens.push(word);
      }
      word.chars.push({ ch, idx: i });
    }
  }
  return tokens;
}

export default function TypingLine({
  typing,
  size = "md",
  align = "center",
}: {
  typing: Typing;
  size?: "sm" | "md" | "lg";
  align?: "center" | "left";
}) {
  const { target, typed, finished, setCharRef } = typing;

  const renderChar = ({ ch, idx }: { ch: string; idx: number }) => {
    let cls = "char";
    if (idx < typed.length) {
      cls += typed[idx] === ch ? " ok" : " bad";
    } else if (idx === typed.length && !finished) {
      cls += " cur";
    }
    return (
      <span key={idx} ref={(el) => setCharRef(idx, el)} className={cls}>
        {ch}
      </span>
    );
  };

  return (
    <div
      className={`sentence size-${size} align-${align}`}
      aria-label={target}
    >
      {tokenize(target).map((token, t) =>
        token.isSpace ? (
          renderChar(token.chars[0])
        ) : (
          <span key={`w-${t}`} className="word">
            {token.chars.map(renderChar)}
          </span>
        ),
      )}
    </div>
  );
}
