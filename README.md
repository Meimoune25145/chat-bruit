# Chat'bruit — Monsieur N'importequoi

> *Le chatbot qui pense de travers. Philosophie non garantie.*

Projet réalisé pour le **défi Viveris de la Nuit de l'Info** : un chatbot volontairement absurde, drôle et imprévisible. Son personnage, **Monsieur N'importequoi**, est un philosophe du dimanche qui écoute vraiment vos questions… pour mieux y répondre à côté.

## Ce qu'il sait faire

- **Il rebondit sur la question.** Il reconnaît une vingtaine de types de messages (pourquoi, sens de la vie, amour, travail, animaux, tech, insulte, blague…). Il repère aussi le sujet de la question (« les poissons », « la tour Eiffel ») et le réutilise dans sa réponse.
- **Il ne se répète pas.** Chaque réponse assemble une entrée en matière, un cœur et une conclusion, piochés dans environ 150 phrases. Les 40 dernières phrases utilisées ne ressortent pas.
- **Il est de mauvaise foi.** Il retient ce que vous dites de vous (« je suis fatigué », « j'aime les pizzas ») et vous le ressort plus tard, parfois déformé. Il revient sur vos anciens sujets et écorche votre prénom.
- **Il a des humeurs.** Il en a 8 : inspiré, vexé, complotiste, ravi, confus, somnolent, cosmique… L'avatar change d'expression et **la couleur de toute la page suit son humeur**.
- **Il est susceptible.** Insultez-le ou écrivez EN MAJUSCULES : il boude pendant deux messages. Des excuses arrangent tout.
- **Il réfléchit (un peu).** Avant chaque réponse, il prend entre 0,7 et 4,5 s, avec des phrases comme « Je consulte mon pigeon voyageur… ».
- **Il parle.** Il peut lire ses réponses à voix haute avec une voix grave et posée, grâce à l'API de synthèse vocale du navigateur.
- **Il garde la conversation.** Elle est sauvegardée dans le navigateur et reprend au rechargement de la page. Le bouton ↺ repart de zéro.
- **Il a une pensée du jour.** Elle change chaque jour et se partage en un clic.

<details>
<summary>🥚 Easter eggs (attention, ça divulgâche)</summary>

- Parlez-lui de **42**, de **Viveris** ou de la **Nuit de l'Info**.
- Demandez-lui une **blague**.
- Tapez le **code Konami** n'importe où sur la page : ↑ ↑ ↓ ↓ ← → ← → B A.

</details>

## Démarrer

Il faut Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm start` | Sert le build de production |
| `npm run lint` | ESLint |
| `npm test` | Tests du moteur (53 tests, runner natif de Node) |

## Technologies

- **Next.js 16** (App Router, Cache Components), **React 19**, **TypeScript** en mode strict
- **Tailwind CSS 4** avec des couleurs centralisées (`@theme` dans `app/globals.css`)
- **Aucune dépendance en plus du framework** : la voix utilise l'API Web Speech, les tests utilisent `node:test`, les animations sont en CSS.

## Architecture

```
app/
  layout.tsx            métadonnées, polices, langue
  page.tsx              composant serveur : assemble la page
  globals.css           couleurs, humeurs (data-mood), animations
  icon.svg              icône d'onglet
  opengraph-image.tsx   image d'aperçu pour le partage de lien
components/
  chat/                 ChatProvider (état partagé), Chat, MessageList,
                        MessageBubble, Composer, Suggestions, TypingIndicator
  persona/              HeroIntro / HeroDetails, PersonaAvatar, QuoteOfTheDay
  layout/               SiteHeader, SiteFooter
hooks/                  useChat, useSpeech, useKonami
lib/
  engine/               le cerveau : TypeScript pur, sans React
    content.ts          ← TOUT le texte du personnage
    intents.ts          types de messages, easter eggs, détection des cris
    text.ts             repérage du sujet, du prénom et de ce que vous dites de vous ; accords
    moods.ts            choix de l'humeur
    index.ts            respond() : assemble la réponse
  chat/                 messages, suggestions, pensées du jour, sauvegarde
tests/                  tests du moteur et des utilitaires
```

### Choix techniques

- **Un moteur local, sans IA générative.** Il fonctionne sans réseau ni clé API et ne coûte rien. On maîtrise aussi entièrement l'humour, et la démo ne peut pas tomber en panne à cause d'un service externe.
- **Un moteur qui ne dépend pas de l'extérieur.** `respond(question, état, hasard)` renvoie un nouvel état sans rien modifier, et le hasard est passé en paramètre. Avec une graine fixe, les réponses sont reproductibles, ce qui le rend facile à tester.
- **Le minimum de JavaScript dans le navigateur.** La page est un composant serveur ; seuls le chat, l'avatar et la pensée du jour s'exécutent dans le navigateur.
- **Les humeurs passent par le CSS.** `ChatProvider` pose un attribut `data-mood` autour de la page, et chaque humeur redéfinit les variables de couleur. Il n'y a aucune logique de couleur en JavaScript.
- **Pas de décalage entre serveur et navigateur.** La sauvegarde, la date du jour et la synthèse vocale ne sont lues qu'après le premier affichage (via `useSyncExternalStore`), pour que le HTML du serveur et le premier rendu du navigateur soient identiques.
- **Accessibilité.** Les contrastes respectent WCAG AA. Les nouvelles réponses sont annoncées aux lecteurs d'écran (`role="log"`, `aria-live`). Les champs ont des labels, le focus clavier est visible, et les animations sont coupées si le système demande moins d'animations.

## Ajouter de l'humour

Tout le texte se trouve dans **`lib/engine/content.ts`** :

- ajouter une phrase dans un tableau suffit, elle sera tirée au sort automatiquement ;
- les variables `{sujet}`, `{de_sujet}`, `{objet}`, `{philosophe}`, `{nom}` sont remplies à la volée ;
- une phrase qui utilise `{sujet}` ne sort que si un sujet a été trouvé dans la question.

Pour un nouveau type de message, ajoutez ses mots-clés dans `lib/engine/intents.ts` et ses réponses dans `CORES`. TypeScript signale les oublis. Lancez ensuite `npm test` : le test de charge vérifie qu'aucune réponse ne contient de variable non remplie.

## Déploiement

Le site est entièrement statique et se déploie tel quel sur **Vercel** : importez le dépôt, aucune configuration n'est nécessaire. L'URL utilisée pour l'image de partage est détectée automatiquement. Ailleurs, définissez la variable `SITE_URL` (par exemple `https://chat-bruit.example`) avant `npm run build`.

---

CHAT'BRUIT © 2026 — *La créativité avant la logique.*
