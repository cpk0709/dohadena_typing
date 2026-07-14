"use client";

import { useEffect, useState } from "react";
import {
  LOCAL_QUOTES,
  fetchOnlineQuotes,
  randomQuote,
  type Quote,
} from "@/lib/content/quotes";
import type { LangChoice } from "@/lib/i18n";
import { useTyping, type FxBus } from "@/lib/useTyping";
import TypingLine from "@/components/TypingLine";
import SessionStats from "@/components/SessionStats";
import ComboBadge from "@/components/ComboBadge";

export default function QuotesMode({
  fx,
  lang,
}: {
  fx: FxBus;
  lang: LangChoice;
}) {
  const [onlinePool, setOnlinePool] = useState<Quote[] | null>(null);
  const [quote, setQuote] = useState<Quote>(LOCAL_QUOTES[0]);

  // API quotes carry no translations, so translation mode always draws
  // from the curated local pool — accuracy over volume.
  const pool = lang === "none" && onlinePool ? onlinePool : LOCAL_QUOTES;

  const typing = useTyping({
    fx,
    initialTarget: LOCAL_QUOTES[0].text,
    onNext: () => nextQuote(),
  });

  const nextQuote = () => {
    const q = randomQuote(pool, quote);
    setQuote(q);
    typing.resetSession();
    typing.loadTarget(q.text);
  };

  // Randomize the first quote client-side, then try the public quote API
  // (dummyjson.com) with the curated local list as a permanent fallback.
  useEffect(() => {
    let alive = true;
    const q = randomQuote(LOCAL_QUOTES);
    setQuote(q);
    typing.loadTarget(q.text);
    fetchOnlineQuotes().then((fetched) => {
      if (alive && fetched) {
        setOnlinePool(fetched);
      }
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <SessionStats typing={typing} />
      <main className="arena">
        <ComboBadge combo={typing.combo} />
        <TypingLine typing={typing} />
        <p className="quote-attrib">
          — {quote.author}
          {quote.source ? ` · ${quote.source}` : ""}
        </p>
        {lang !== "none" && quote.tr && (
          <p className="quote-translation">{quote.tr[lang]}</p>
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
          {typing.finished
            ? "Press ENTER for the next quote"
            : typing.correctPrefix < typing.typed.length
              ? "Backspace to fix the red characters"
              : "Type the quote exactly — ESC resets"}
        </p>
        <p className="pool-status">
          {lang !== "none"
            ? `LOCAL POOL ${pool.length} · TRANSLATED`
            : onlinePool
              ? `ONLINE POOL ${pool.length}`
              : `LOCAL POOL ${pool.length}`}
        </p>

        {typing.finished && (
          <div className="result-card" role="dialog" aria-label="result">
            <h2>QUOTE CLEARED</h2>
            <p className="result-quote">
              &ldquo;{quote.text}&rdquo; — {quote.author}
            </p>
            <div className="result-grid">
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
              <div>
                <span>MISSES</span>
                <strong>{typing.errors}</strong>
              </div>
            </div>
            <button
              type="button"
              className="next-btn"
              onClick={() => nextQuote()}
            >
              NEXT QUOTE ⏎
            </button>
          </div>
        )}
      </main>
    </>
  );
}
