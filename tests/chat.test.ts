import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createSeededRng } from "../lib/engine";
import {
  INITIAL_SUGGESTIONS,
  SUGGESTION_POOL,
  createMessage,
  drawSuggestions,
} from "../lib/chat/messages";
import { QUOTES, quoteForDay } from "../lib/chat/quotes";

describe("drawSuggestions", () => {
  it("tire 3 suggestions distinctes, différentes de celles affichées", () => {
    const rng = createSeededRng(3);
    for (let i = 0; i < 200; i++) {
      const next = drawSuggestions(INITIAL_SUGGESTIONS, rng);
      assert.equal(next.length, 3);
      assert.equal(new Set(next).size, 3);
      for (const suggestion of next) {
        assert.ok(!INITIAL_SUGGESTIONS.includes(suggestion));
        assert.ok(SUGGESTION_POOL.includes(suggestion));
      }
    }
  });
});

describe("quoteForDay", () => {
  it("donne la même pensée toute la journée, prise dans le réservoir", () => {
    assert.equal(quoteForDay("2026-12-03"), quoteForDay("2026-12-03"));
    assert.ok(QUOTES.includes(quoteForDay("2026-12-03")));
  });

  it("varie d'un jour à l'autre sur un mois", () => {
    const quotes = new Set(
      Array.from({ length: 30 }, (_, day) => quoteForDay(`2026-12-${String(day + 1).padStart(2, "0")}`)),
    );
    assert.ok(quotes.size >= 5, `seulement ${quotes.size} pensées différentes`);
  });
});

describe("createMessage", () => {
  it("génère des identifiants uniques", () => {
    const ids = new Set(Array.from({ length: 500 }, () => createMessage("user", "x").id));
    assert.equal(ids.size, 500);
  });
});
