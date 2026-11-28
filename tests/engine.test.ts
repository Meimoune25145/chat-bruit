import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MOODS,
  createEngineState,
  createSeededRng,
  konamiReply,
  respond,
  type EngineState,
} from "../lib/engine";
import { detectEasterEgg, detectIntent, isShouting } from "../lib/engine/intents";
import { pickFresh } from "../lib/engine/random";

/** Enchaîne plusieurs messages et renvoie toutes les réponses. */
function converse(questions: string[], seed = 1) {
  const rng = createSeededRng(seed);
  let state = createEngineState();
  return questions.map((question) => {
    const result = respond(question, state, rng);
    state = result.state;
    return result;
  });
}

const SAMPLE_QUESTIONS = [
  "Bonjour !",
  "Je m'appelle Meimoune",
  "Pourquoi les poissons ne parlent-ils pas ?",
  "Je suis fatigué et j'aime les pizzas",
  "Tu es nul",
  "POURQUOI TU NE RÉPONDS JAMAIS ?",
  "Pardon",
  "Que penses-tu de 42 ?",
  "Raconte-moi une blague",
  "ok",
  "?",
  "C'est quoi l'intelligence artificielle ?",
];

describe("detectIntent", () => {
  const cases: [string, string][] = [
    ["Pourquoi les poissons ne parlent-ils pas ?", "animaux"],
    ["Quel est le sens de la vie ?", "sens"],
    ["Pourquoi le lundi existe-t-il ?", "travail"],
    ["Pourquoi le ciel est bleu ?", "meteo"], // « ciel » : indice météo faible, mais plus fort qu'un simple « pourquoi »
    ["Pourquoi les montagnes sont pointues ?", "pourquoi"],
    ["Tu es nul", "insulte"],
    ["Bonjour !", "salutation"],
    ["Comment ça va ?", "etat"],
    ["ok", "acquiescement"],
    ["Raconte-moi une blague", "blague"],
    ["Pardon, désolé", "excuse"],
    ["Est-ce que demain existe ?", "temps"],
    ["Quelle est la couleur du silence ?", "general"],
  ];
  for (const [question, expected] of cases) {
    it(`${question} → ${expected}`, () => {
      assert.equal(detectIntent(question, false), expected);
    });
  }

  it("une présentation l'emporte sur tout le reste", () => {
    assert.equal(detectIntent("Bonjour, je m'appelle Léa", true), "presentation");
  });

  it("« chat » ne se déclenche pas dans « chatbot »", () => {
    assert.notEqual(detectIntent("Tu es un chatbot ?", false), "animaux");
  });
});

describe("easter eggs et cris", () => {
  it("détecte les mots secrets", () => {
    assert.equal(detectEasterEgg("Que penses-tu de 42 ?"), "42");
    assert.equal(detectEasterEgg("Tu connais Viveris ?"), "viveris");
    assert.equal(detectEasterEgg("C'est quoi la Nuit de l'Info ?"), "ndi");
    assert.equal(detectEasterEgg("J'ai 420 euros"), null);
  });

  it("reconnaît un message en majuscules", () => {
    assert.equal(isShouting("POURQUOI TU NE RÉPONDS PAS ?"), true);
    assert.equal(isShouting("Pourquoi ?"), false);
    assert.equal(isShouting("OK"), false); // trop court pour crier
  });
});

describe("pickFresh", () => {
  it("épuise toutes les options avant de répéter", () => {
    const rng = createSeededRng(5);
    const items = ["a", "b", "c", "d"];
    const recent: string[] = [];
    for (let i = 0; i < items.length; i++) recent.push(pickFresh(rng, items, recent));
    assert.deepEqual([...recent].sort(), items);
  });

  it("reprend ensuite la plus ancienne", () => {
    const rng = createSeededRng(5);
    assert.equal(pickFresh(rng, ["a", "b"], ["b", "a"]), "b");
  });
});

describe("respond", () => {
  it("est déterministe avec une graine fixe", () => {
    const first = converse(SAMPLE_QUESTIONS, 42).map((r) => r.reply);
    const second = converse(SAMPLE_QUESTIONS, 42).map((r) => r.reply);
    assert.deepEqual(first, second);
  });

  it("ne modifie pas l'état reçu", () => {
    const state = createEngineState();
    const snapshot = structuredClone(state);
    respond("Je suis fatigué", state, createSeededRng(1));
    assert.deepEqual(state, snapshot);
  });

  it("produit toujours des réponses complètes et variées (3 000 messages)", () => {
    const rng = createSeededRng(9);
    let state: EngineState = createEngineState();
    let previous = "";
    for (let i = 0; i < 3000; i++) {
      const result = respond(SAMPLE_QUESTIONS[i % SAMPLE_QUESTIONS.length], state, rng);
      state = result.state;
      assert.doesNotMatch(result.reply, /\{|\}|undefined|NaN/, result.reply);
      assert.notEqual(result.reply, previous, "même réponse deux fois de suite");
      assert.ok(result.thinkingMs >= 700 && result.thinkingMs <= 4500, `délai ${result.thinkingMs}`);
      assert.ok(result.mood in MOODS, `humeur inconnue ${result.mood}`);
      assert.ok(result.state.recent.length <= 40);
      previous = result.reply;
    }
  });

  it("retient le prénom sans en faire un sujet", () => {
    const [result] = converse(["Je m'appelle Meimoune"]);
    assert.equal(result.intent, "presentation");
    assert.equal(result.state.userName, "Meimoune");
    assert.deepEqual(result.state.topics, []);
    assert.match(result.reply, /Meimoune/);
  });

  it("mémorise ce que l'utilisateur dit de lui", () => {
    const [result] = converse(["Je suis fatigué et j'aime les pizzas"]);
    assert.deepEqual(result.state.facts, [
      { verb: "étiez", complement: "fatigué" },
      { verb: "aimiez", complement: "les pizzas" },
    ]);
  });

  it("boude après une insulte, puis pardonne aux excuses", () => {
    const [insult, sulking, excuse] = converse(["Tu es nul", "Pourquoi le ciel est bleu ?", "Pardon"]);
    assert.equal(insult.mood, "vexe");
    assert.equal(insult.state.sulk, 2);
    assert.equal(sulking.mood, "vexe");
    assert.equal(sulking.state.sulk, 1);
    assert.equal(excuse.mood, "ravi");
    assert.equal(excuse.state.sulk, 0);
  });

  it("la bouderie s'éteint toute seule après deux messages", () => {
    const results = converse(["Tu es nul", "Pourquoi ?", "Comment ?", "Quelle est la couleur du vent ?"]);
    assert.deepEqual(results.map((r) => r.state.sulk), [2, 1, 0, 0]);
  });

  it("se vexe quand on crie", () => {
    const [result] = converse(["POURQUOI TU NE RÉPONDS JAMAIS ?"]);
    assert.equal(result.mood, "vexe");
  });

  it("déclenche l'easter egg 42 en mode cosmique", () => {
    const [result] = converse(["Que penses-tu de 42 ?"]);
    assert.equal(result.intent, "easterEgg");
    assert.equal(result.mood, "cosmique");
  });
});

describe("konamiReply", () => {
  it("passe en mode cosmique sans faire avancer la conversation", () => {
    const state = createEngineState();
    const result = konamiReply(state, createSeededRng(1));
    assert.equal(result.mood, "cosmique");
    assert.equal(result.state.turn, state.turn);
    assert.ok(result.reply.length > 0);
  });
});
