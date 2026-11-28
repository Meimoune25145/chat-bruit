import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  capitalize,
  extractFacts,
  extractName,
  extractTopic,
  flipPossessives,
  normalize,
  sharesStem,
  withDe,
} from "../lib/engine/text";

describe("normalize", () => {
  it("retire accents, majuscules et ponctuation", () => {
    assert.equal(normalize("Ça va ?! L’été"), "ca va l ete");
  });
});

describe("capitalize", () => {
  it("met une majuscule, même derrière un guillemet", () => {
    assert.equal(capitalize("les poissons"), "Les poissons");
    assert.equal(capitalize("« pizza »"), "« Pizza »");
  });
});

describe("withDe", () => {
  const cases: [string, string][] = [
    ["le lundi", "du lundi"],
    ["les poissons", "des poissons"],
    ["la vie", "de la vie"],
    ["l’univers", "de l’univers"],
    ["un chat", "d’un chat"],
    ["votre chat", "de votre chat"],
  ];
  for (const [input, expected] of cases) {
    it(`${input} → ${expected}`, () => assert.equal(withDe(input), expected));
  }
});

describe("flipPossessives", () => {
  it("inverse le point de vue utilisateur / bot", () => {
    assert.equal(flipPossessives("mon chat et ta moustache"), "votre chat et ma moustache");
    assert.equal(flipPossessives("mes devoirs"), "vos devoirs");
  });

  it("ne touche pas aux mots qui contiennent « mon »", () => {
    assert.equal(flipPossessives("le monde"), "le monde");
  });
});

describe("extractTopic", () => {
  const cases: [string, string | null][] = [
    ["Pourquoi les poissons ne parlent-ils pas ?", "les poissons"],
    ["Quel est le sens de la vie ?", "le sens de la vie"],
    ["Pourquoi le lundi existe-t-il ?", "le lundi"],
    ["Est-ce que mon chat m'aime ?", "votre chat"],
    ["Que penses-tu de la tour Eiffel ?", "la tour Eiffel"],
    ["Pizza ?", "« pizza »"],
    ["?", null],
  ];
  for (const [question, expected] of cases) {
    it(JSON.stringify(question), () => {
      assert.equal(extractTopic(question)?.plain ?? null, expected);
    });
  }
});

describe("extractFacts", () => {
  it("découpe sur les conjonctions et conjugue à l'imparfait", () => {
    assert.deepEqual(
      extractFacts("Je suis fatigué et j'aime les pizzas, mais je déteste mon patron"),
      [
        { verb: "étiez", complement: "fatigué" },
        { verb: "aimiez", complement: "les pizzas" },
        { verb: "détestiez", complement: "votre patron" },
      ],
    );
  });

  it("ne trouve rien dans une question sans « je »", () => {
    assert.deepEqual(extractFacts("Quel est le sens de la vie ?"), []);
  });
});

describe("extractName", () => {
  it("reconnaît plusieurs tournures", () => {
    assert.equal(extractName("Bonjour, je m'appelle meimoune !"), "Meimoune");
    assert.equal(extractName("Moi c'est Camille"), "Camille");
    assert.equal(extractName("Mon prénom est Léa"), "Léa");
  });

  it("renvoie null sans présentation", () => {
    assert.equal(extractName("Comment ça va ?"), null);
  });
});

describe("sharesStem", () => {
  it("rapproche les formes d'un même mot", () => {
    assert.equal(sharesStem("perd", "perdent"), true);
    assert.equal(sharesStem("cle", "cle"), true);
  });

  it("distingue les mots qui se ressemblent seulement au début", () => {
    assert.equal(sharesStem("montagne", "montre"), false);
  });
});

describe("normalize et ligatures", () => {
  it("décompose « œ » et « æ »", () => {
    assert.equal(normalize("Cœur et ex æquo"), "coeur et ex aequo");
  });
});
