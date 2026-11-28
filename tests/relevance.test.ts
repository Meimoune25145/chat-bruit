import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CORES, GENERIC_WITHOUT_TOPIC } from "../lib/engine/content";
import {
  createEngineState,
  createSeededRng,
  respond,
  type EngineReply,
  type IntentId,
} from "../lib/engine";
import { extractTopics, normalize } from "../lib/engine/text";

/*
 * Tests de pertinence : chaque réponse doit garder un lien identifiable avec
 * la question. Les lexiques ci-dessous sont écrits indépendamment du contenu
 * du moteur : une réponse passe si son cœur contient un mot du domaine
 * (racine, ex. « travail » couvre « travaillent ») ou le sujet de la question.
 */
const LEXICON: Record<string, string[]> = {
  travail: ["travail", "boulot", "lundi", "patron", "reunion", "bureau", "emploi", "carriere", "licenci", "promu", "collegue", "entreprise", "hamster", "photocopieuse", "machine a cafe", "heures", "teletravail", "fourmi", "classeur", "productivit"],
  argent: ["argent", "riche", "euro", "banqu", "econom", "salaire", "dette", "prix", "impot", "centime", "tirelire", "portefeuille", "billet", "financ", "investi", "epargn", "interet", "ruine", "pauvre"],
  consommation: ["achet", "achat", "objet", "magasin", "solde", "colis", "publicite", "besoin", "caddie", "placard", "carton", "emball", "appareil", "payer", "inutile", "ecureuil", "culpabilit", "supermarche", "machines"],
  amour: ["amour", "amoureu", "aime", "aimer", "coeur", "couple", "ame soeur", "romanti", "sentiment"],
  tech: ["ordinateur", "intelligence", "robot", "internet", "bug", "telephone", "wi fi", "informati", "chatbot", "machine", "mise a jour", "connect", "reseau", "calcul", "eteindre", "grille pain", "aspirateur", "fonctionnalit"],
  nourriture: ["mang", "pizza", "faim", "repas", "cuisin", "fromage", "chocolat", "croissant", "cafe", "biscuit", "legume", "fruit", "frigo", "recette", "lait", "beurre", "aliment", "baguette", "camembert", "sauce", "culinaire", "miette"],
  meteo: ["meteo", "pluie", "pleu", "soleil", "neige", "froid", "chaud", "orage", "nuage", "parapluie", "ciel", "hiver", "barometre", "thermo", "beau"],
  etudes: ["revis", "examen", "cours", "math", "diplome", "universit", "etudi", "professeur", "cahier", "stylo", "apprend", "crayon", "livre", "surlign", "calculatrice", "memoire", "connaissance"],
  quotidien: ["reveil", "vaisselle", "cle", "chaussette", "machine a laver", "metro", "sieste", "voisin", "telecommande", "matin", "assiette", "sonnerie", "canape", "perceuse"],
};

/** Questions réalistes par domaine (le domaine attendu sert aussi de lexique). */
const QUESTIONS: Record<string, string[]> = {
  travail: [
    "Pourquoi mon patron organise autant de réunions ?",
    "Comment survivre au lundi matin ?",
    "Est-ce que le télétravail rend plus productif ?",
  ],
  argent: [
    "Pourquoi les prix augmentent tout le temps ?",
    "Comment devenir riche rapidement ?",
    "Mon salaire suffit-il pour vivre ?",
  ],
  consommation: [
    "Pourquoi acheter des choses inutiles ?",
    "Pourquoi les gens font la queue pendant les soldes ?",
    "Est-ce que la publicité nous manipule ?",
  ],
  amour: [
    "Comment trouver l'amour ?",
    "Pourquoi les couples se disputent ?",
    "Est-ce que l'amour dure toujours ?",
  ],
  tech: [
    "Pourquoi mon ordinateur est si lent ?",
    "L'intelligence artificielle va-t-elle nous remplacer ?",
    "Pourquoi mon téléphone n'a plus de batterie ?",
  ],
  nourriture: [
    "Que manger ce soir ?",
    "Faut-il mettre de l'ananas sur la pizza ?",
    "Pourquoi le chocolat est si bon ?",
  ],
  meteo: [
    "Quel temps fera-t-il demain ?",
    "Pourquoi il pleut toujours le week-end ?",
    "Pourquoi fait-il si froid en hiver ?",
  ],
  etudes: [
    "Comment réussir mes examens ?",
    "Pourquoi les maths sont si difficiles ?",
    "Comment réviser efficacement ?",
  ],
  quotidien: [
    "Pourquoi je perds toujours mes clés ?",
    "Comment se lever le matin sans réveil ?",
    "Pourquoi la vaisselle sale s'accumule ?",
  ],
};

const SEEDS = 40;

function answerFresh(question: string, seed: number): EngineReply {
  return respond(question, createEngineState(), createSeededRng(seed));
}

function hasLexiconWord(text: string, lexicon: string[]): boolean {
  const normalized = normalize(text);
  const words = normalized.split(" ");
  const padded = ` ${normalized} `;
  return lexicon.some((entry) =>
    entry.includes(" ") ? padded.includes(` ${entry} `) : words.some((word) => word.startsWith(entry)),
  );
}

/** Lien avec la question : un mot du domaine, ou le sujet repris tel quel. */
function isLinked(reply: EngineReply, question: string, domain: string): boolean {
  if (hasLexiconWord(reply.core, LEXICON[domain])) return true;
  return extractTopics(question).some((topic) => reply.core.includes(topic.plain));
}

describe("détection du domaine", () => {
  for (const [domain, questions] of Object.entries(QUESTIONS)) {
    for (const question of questions) {
      it(`${question} → ${domain}`, () => {
        assert.equal(answerFresh(question, 1).intent, domain);
      });
    }
  }
});

describe("lien avec la question (40 tirages par question)", () => {
  for (const [domain, questions] of Object.entries(QUESTIONS)) {
    for (const question of questions) {
      it(question, () => {
        for (let seed = 0; seed < SEEDS; seed++) {
          const reply = answerFresh(question, seed);
          assert.ok(isLinked(reply, question, domain), `graine ${seed}, réponse hors sujet : « ${reply.core} »`);
          assert.ok(
            !GENERIC_WITHOUT_TOPIC.includes(reply.core),
            `graine ${seed}, réponse passe-partout : « ${reply.core} »`,
          );
        }
      });
    }
  }
});

describe("variété", () => {
  for (const [domain, questions] of Object.entries(QUESTIONS)) {
    it(`${domain} : au moins 5 cœurs différents sur 40 tirages`, () => {
      const cores = new Set<string>();
      for (let seed = 0; seed < SEEDS; seed++) cores.add(answerFresh(questions[0], seed).core);
      assert.ok(cores.size >= 5, `seulement ${cores.size} réponses différentes`);
    });
  }

  it("la même question posée 8 fois de suite reçoit 8 réponses différentes", () => {
    const rng = createSeededRng(11);
    let state = createEngineState();
    const cores = new Set<string>();
    for (let i = 0; i < 8; i++) {
      const reply = respond("Pourquoi mon patron organise autant de réunions ?", state, rng);
      state = reply.state;
      cores.add(reply.core);
    }
    assert.equal(cores.size, 8);
  });
});

describe("le cas signalé en test réel", () => {
  const QUESTION =
    "Pourquoi les humains travaillent toute leur vie pour acheter des choses dont ils n'ont pas besoin ?";

  it("est compris comme consommation + travail, plus comme « sens de la vie »", () => {
    const reply = answerFresh(QUESTION, 1);
    assert.equal(reply.intent, "consommation");
    assert.equal(reply.secondaryIntent, "travail");
  });

  it("donne toujours une réponse sur le travail ou la consommation", () => {
    const lexicon = [...LEXICON.travail, ...LEXICON.consommation, ...LEXICON.argent];
    for (let seed = 0; seed < SEEDS; seed++) {
      const reply = answerFresh(QUESTION, seed);
      assert.ok(hasLexiconWord(reply.core, lexicon), `graine ${seed} : « ${reply.core} »`);
      assert.doesNotMatch(reply.core, /chaussette : on la cherche partout/);
    }
  });
});

describe("questions sans domaine connu", () => {
  it("un « pourquoi » avec sujet cite toujours ce sujet", () => {
    for (let seed = 0; seed < SEEDS; seed++) {
      const reply = answerFresh("Pourquoi les montagnes sont pointues ?", seed);
      assert.equal(reply.intent, "pourquoi");
      assert.match(reply.core, /montagnes/i, `graine ${seed} : « ${reply.core} »`);
    }
  });

  it("une question libre avec sujet cite toujours ce sujet", () => {
    for (let seed = 0; seed < SEEDS; seed++) {
      const reply = answerFresh("Que penses-tu de la tour Eiffel ?", seed);
      assert.equal(reply.intent, "general");
      assert.match(reply.core, /tour Eiffel/, `graine ${seed} : « ${reply.core} »`);
    }
  });

  it("sans domaine ni sujet, les réponses passe-partout restent possibles", () => {
    const reply = answerFresh("?", 1);
    assert.ok(GENERIC_WITHOUT_TOPIC.includes(reply.core));
  });
});

describe("faux positifs corrigés", () => {
  const cases: [string, IntentId][] = [
    ["Pourquoi les bêtes ont-elles des poils ?", "animaux"],
    ["Pourquoi acheter des choses inutiles ?", "consommation"],
    ["Quelle est la clé du bonheur ?", "sens"],
    ["Quelle est la question la plus bête du monde ?", "general"],
  ];
  for (const [question, expected] of cases) {
    it(`${question} → ${expected}`, () => {
      assert.equal(answerFresh(question, 1).intent, expected);
    });
  }

  it("une vraie insulte reste une insulte", () => {
    assert.equal(answerFresh("Tu es bête", 1).intent, "insulte");
    assert.equal(answerFresh("Espèce d'idiot", 1).intent, "insulte");
  });

  it("un verbe inversé n'est jamais pris pour un sujet", () => {
    for (const topic of extractTopics("Quel temps fera-t-il demain ?")) {
      assert.doesNotMatch(topic.plain, /fera-t-il/);
    }
  });

  it("les intentions sociales n'ont pas changé", () => {
    for (const intent of ["salutation", "merci", "insulte", "excuse", "blague"] as const) {
      assert.ok(CORES[intent].length > 0);
    }
  });
});

describe("préférence pour la réplique la plus proche", () => {
  it("« Pourquoi je perds mes clés ? » appelle surtout la réplique sur les clés", () => {
    let hits = 0;
    for (let seed = 0; seed < SEEDS; seed++) {
      if (/clés/.test(answerFresh("Pourquoi je perds toujours mes clés ?", seed).core)) hits += 1;
    }
    assert.ok(hits >= SEEDS / 2, `réplique sur les clés dans ${hits}/${SEEDS} tirages seulement`);
  });
});
