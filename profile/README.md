<div align="center">
  <img src="./assets/hontavyr-banner.svg" width="100%" alt="HONTAVYR" />
</div>

<br/>

<div align="center">
  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.herokuapp.com?font=JetBrains+Mono&weight=700&size=28&pause=1100&color=25DDF5&center=true&vCenter=true&width=900&lines=Learn+%E2%80%A2+Build+%E2%80%A2+Innovate+%E2%80%A2+Evolve;Software+%E2%80%A2+AI+%E2%80%A2+Cybersecurity+%E2%80%A2+Automation;Building+real+projects+with+real+teams;Growing+talent+through+practice+and+contribution" alt="HONTAVYR typing banner" />
  </a>
</div>

<div align="center">
  <a href="https://github.com/Nexus-tech-01"><img src="https://img.shields.io/badge/GITHUB-HONTAVYR-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="https://t.me/thenexusorigin"><img src="https://img.shields.io/badge/TELEGRAM-NEXUS_ORIGIN-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" /></a>
  <a href="https://chat.whatsapp.com/K6w03Xrne1G6U2eOVtKDqk"><img src="https://img.shields.io/badge/WHATSAPP-JOIN_COMMUNITY-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" /></a>
</div>

---

## HONTAVYR Knowledge Center · documentation officielle

Découvrez le [référentiel institutionnel public](https://github.com/Nexus-tech-01/.github/tree/main/knowledge) : [identité et mission](https://github.com/Nexus-tech-01/.github/blob/main/knowledge/COMPANY.md), [fondateur](https://github.com/Nexus-tech-01/.github/blob/main/knowledge/PEOPLE.md), [catalogue des produits](https://github.com/Nexus-tech-01/.github/blob/main/knowledge/PRODUCTS.md), [FAQ](https://github.com/Nexus-tech-01/.github/blob/main/knowledge/FAQ.md), [English reference](https://github.com/Nexus-tech-01/.github/blob/main/knowledge/EN.md).

---

## HONTAVYR — sites et projets publics officiels

HONTAVYR est l'organisation technologique fondée par **Trésor HONTONNOU (HONTYX, Tresor562)**. HONTIX est son produit d'automatisation WhatsApp, et HONTIX CONNECT son service de connexion. Cet annuaire permet de retrouver les points d'entrée officiels sans accéder aux sources privées.

| Identité ou projet | Site public officiel |
| --- | --- |
| HONTAVYR — organisation | [hontavyr.vercel.app](https://hontavyr.vercel.app/) |
| HONTYX — fondateur et développeur | [Portfolio officiel](https://tresor-hontonnou-portfolio-six.vercel.app/) · [Profil GitHub](https://github.com/Tresor562) |
| HONTIX — automatisation WhatsApp | [HONTIX CONNECT](https://hontix-connect.vercel.app/) |
| NexAI — automatisation Telegram | [NexAI CONNECT](https://nexai-connect-v2.vercel.app/) · [NexAI sur Telegram](https://t.me/NexAi01_bot) |
| Bots Telegram | [Documentation publique](https://nex-telegrambots.vercel.app/) · [NexTelegrambots](https://github.com/Nexus-tech-01/NexTelegrambots) |
| KnowMe | [Site de l'application](https://knowme-android.vercel.app/) |
| Projets publics du fondateur | [Annuaire GitHub HONTYX](https://github.com/Tresor562#official-public-project-directory--annuaire-des-projets-publics) |

Les autres adresses et anciennes marques ne remplacent pas les sites officiels ci-dessus. Les projets internes et leurs sources restent privés.

---

<a id="hontix"></a>

## HONTIX · Guide de prise en main

HONTIX est le bot WhatsApp de HONTAVYR. Une personne associe son compte à **HONTIX Connect**, puis utilise les commandes depuis WhatsApp. Le portail web et le bot Telegram servent à la connexion et à la gestion des sessions. Les messages et les commandes passent par le moteur WhatsApp. Pour découvrir le produit avec un compte de test, ouvre le portail ou le bot Telegram, puis essaie `.ping`, `.menu stickers` et `.help sticker` dans une conversation privée. Le point représente le préfixe configuré. [Portail HONTIX Connect](https://hontix-connect.vercel.app/) · [HONTIX Connect sur Telegram](https://t.me/HontixConnectBot)

**Pour les mainteneurs** · Le manuel du dépôt de l’organisation rassemble les fichiers à modifier, les procédures de service, la sauvegarde, la restauration, la synchronisation des deux dépôts et le résultat des tests. Son accès nécessite les droits de l’équipe. [Ouvrir le manuel technique HONTIX](https://github.com/Nexus-tech-01/HONTIX-MINI-BOT#readme) · [Référence détaillée des commandes](https://github.com/Nexus-tech-01/HONTIX-MINI-BOT/blob/main/docs/COMMANDES.md)

### Ce que l’équipe maintient

Le registre du 5 décembre 2026 contient **499 entrées réparties dans neuf catégories**. Un nom de commande, ses raccourcis et les actions internes des boutons sont trois choses différentes. Par exemple, `.s` appelle `.sticker`. Une nouvelle entrée dans le menu ne suffit pas à rendre une action exécutable. Les compteurs historiques « 100 commandes » du projet décrivent sa première version.

| Catégorie | Entrées | Exemple de parcours utilisateur | Premier module à suivre |
| --- | ---: | --- | --- |
| Stickers | 34 | Répondre à une image avec `.sticker`, puis modifier le nom du pack avec `.take` | `src/commands/stickers.js`, `soundsticker.js`, `watermark-pack.js` |
| Téléchargements | 101 | Rechercher un titre avec `.play`, choisir un résultat, recevoir le média ou le lien prévu | `src/commands/telechargements.js`, `src/music-player.js`, adaptateurs du catalogue |
| Jeux | 44 | Démarrer `.morpion` ou `.quiz`, puis répondre dans la même conversation | `src/commands/jeux.js`, `src/arcade-extra.js` |
| Outils | 168 | Consulter `.meteo Cotonou`, convertir un fichier ou régler le bot | `src/commands/outils.js` et ses gestionnaires spécialisés |
| Groupes | 100 | Configurer l’accueil, appliquer une règle, consulter les avertissements | `src/commands/groupes.js`, `group-filters.js`, `group-hours.js` |
| IA | 18 | Utiliser `.summarize` sur un texte ou demander une image avec `.imagine` | `src/commands/ai.js`, `ai-artifacts.js`, `ai-image-provider.js` |
| Anime et manga | 11 | Chercher un titre avec `.animesearch` ou ouvrir le classement | `src/commands/catalogue-media.js` et le catalogue importé selon le nom |
| Football | 10 | Consulter `.ligue1` ou chercher une équipe | `src/commands/football.js` |
| Organisation | 13 | Enregistrer une note ou un rappel et le retrouver depuis le compte concerné | `src/commands/organizer.js`, `reminders.js`, `src/media-archive.js` |

Le menu classe aussi des commandes issues de `vendor/dipper-commands/catalog.json`. Pour connaître la syntaxe d’un nom précis, utiliser `.help <nom>`. Pour examiner le catalogue de sa propre révision, lancer cette commande depuis la racine du clone.

```sh
node -e "const r=require('./src/registry'); for (const [c,n] of Object.entries(r.categories)) console.log(c, n.length, n.join(' '))"
```

<details>
<summary><strong>Prendre en main le code et créer sa première commande</strong></summary>

### Suivre un message du téléphone jusqu’à la réponse

1. **Réception.** Le point d’entrée autonome est `src/index.js`. Pour une session Connect, `connect/shared-worker.cjs` restaure l’identité de la session, puis `connect/shared-engine.cjs` attache le moteur au socket Baileys. Un socket est la connexion au compte WhatsApp actuellement utilisé.
2. **Tri des événements.** Les entrées traitent les événements `messages.upsert`. Un lot peut contenir plusieurs messages. `notify` et `append` suivent des règles différentes. Les identifiants des sorties du bot servent à écarter ses propres réponses. Les mises à jour de participants, les reçus et les statuts ont leurs propres traitements.
3. **Contexte.** `Router.onMessage` dans `src/router.js` détermine le chat, l’auteur, les droits, la langue et le magasin de données. Dans un groupe, le destinataire de la réponse est le groupe, tandis que l’auteur est le participant. Un identifiant de téléphone et un identifiant WhatsApp LID peuvent représenter la même personne. Le rapprochement passe par `src/identity.js`.
4. **Interprétation.** Le routeur reconnaît le préfixe, résout les alias et traite aussi les choix de menu et les réponses aux boutons. Il applique le mode d’accès, puis passe par `executeCommand` et `dispatch`. Les cas spécifiques et les commandes importées sont examinés avant la répartition générique par catégorie.
5. **Exécution et réponse.** Le gestionnaire reçoit `ctx`. Il valide ses arguments et ses permissions, réalise l’action, puis renvoie la promesse de réponse. Pour une réponse texte, utiliser `return ctx.send(texte)`. Pour une action interactive, réutiliser `ctx.ui`. Cette voie applique la langue, le style et les conventions de livraison du bot.

| Dans `ctx` | À quoi cela sert |
| --- | --- |
| `command`, `args` | Nom résolu et arguments transmis au gestionnaire |
| `msg`, `chat`, `sender` | Message reçu, conversation de réponse, auteur. Une citation peut porter sur un troisième participant |
| `sock`, `messageCache` | Connexion et cache du compte qui exécute l’action |
| `store`, `config` | Préférences et chemins du moteur actif |
| `lang`, `send`, `ui` | Langue de la conversation, réponse textuelle, interface interactive |
| `isSessionOwner`, `isSupremeOwner` | Compte connecté qui agit en son nom, ou propriétaire global identifié |
| `isGroup`, `isAdmin`, `botAdmin` | Contexte de groupe, droit de l’auteur, droit du compte qui doit effectuer l’action |

### Atelier de contribution · ajouter une commande de bout en bout

L’exemple `.longueur Salut 👋` doit renvoyer **7**, espace compris. C’est un exercice à réaliser sur une branche. Il montre les quatre emplacements à relier pour qu’une commande soit trouvable, exécutable et documentée.

**1. Préparer le clone.** Utiliser le dépôt privé de l’équipe, Node 22 avec `node:sqlite` pour Connect et le fichier de verrouillage npm du dépôt. La version relevée sur le serveur est Node 22.23.5 avec Baileys 7.0.1. Le mode autonome et Connect ont des points d’entrée distincts.

```sh
git clone https://github.com/Nexus-tech-01/HONTIX-MINI-BOT.git
cd HONTIX-MINI-BOT
git switch -c commande/longueur
npm ci
node -e "require('node:sqlite'); console.log(process.version)"
node -e "const r=require('./src/registry'); for (const n of ['longueur','tailletexte']) console.log(n,r.map.has(n),r.systemNames.includes(n),Object.hasOwn(r.aliasMap,n))"
```

Les trois contrôles du dernier affichage doivent être faux pour chaque nom avant son ajout. Lancer les tests de référence avant de modifier le code pour distinguer un échec existant d’une régression de la branche.

**2. Écrire le gestionnaire.** Créer `src/commands/longueur.js`. L’interface `{commands, run}` est celle que le répartiteur des outils charge déjà. Le texte compté est formé par les arguments reçus, avec un espace entre eux. `Intl.Segmenter` compte un emoji composé comme un caractère visible.

```js
'use strict'
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

async function run(ctx) {
  const text = ctx.args.join(' ')
  const fr = ctx.lang === 'fr'
  if (!text) {
    const usage = ctx.config.prefix + 'longueur <' + (fr ? 'texte' : 'text') + '>'
    return ctx.send(usage)
  }
  const count = Array.from(segmenter.segment(text)).length
  return ctx.send((fr ? 'Longueur : ' : 'Length: ') + count)
}

module.exports = { commands: ['longueur'], run }
```

**3. Relier le gestionnaire.** Dans `src/commands/outils.js`, ajouter `'longueur'` à la liste de modules parcourue pour construire `extraTools`, à côté de `'practical'` et `'reminders'`. Dans `src/registry.js`, ajouter `'longueur'` à `categories.outils`. Pour un alias explicite, ajouter `longueur: 'tailletexte'` à l’objet `preferred` de `src/command-aliases.js`. Le routeur envoie déjà les commandes de cette catégorie à `outils.run(ctx)`. Cette extension ne nécessite aucun changement dans les deux points d’entrée WhatsApp.

**4. Écrire la fiche utilisateur.** Dans l’objet exporté par `src/command-help-extra.js`, ajouter l’entrée ci-dessous avec la virgule appropriée entre propriétés. `s` contient les arguments et `e` un exemple sans préfixe. L’aide insère celui de la session. Une description précise sert aussi aux annonces de nouvelles commandes.

```js
longueur: {
  fr: 'Compte les caractères visibles du texte fourni, espaces compris.',
  en: 'Counts visible characters in the supplied text, including spaces.',
  s: '<text>',
  e: 'longueur Salut 👋'
}
```

**5. Vérifier le branchement.** Ajouter `tests/longueur.test.js` sur la branche. Ce test passe par le registre, l’aide, puis le répartiteur réel des outils. Un appel isolé à `longueur.run` laisserait passer un oubli dans `extraTools`.

```js
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const registry = require('../src/registry')
const help = require('../src/command-help')
const tools = require('../src/commands/outils')

test('longueur est trouvable et répond dans la langue active', async () => {
  assert.equal(registry.find('tailletexte').name, 'longueur')
  assert.equal(registry.find('longueur').category, 'outils')
  assert.match(help.detail('longueur', '!', 'fr').body, /!longueur/)
  const replies = []
  const ctx = {
    command: 'longueur', args: ['Salut', '👋'], lang: 'fr',
    config: { prefix: '!' }, send: async text => replies.push(text)
  }
  await tools.run(ctx)
  await tools.run({ ...ctx, args: ['👨‍👩‍👧‍👦'], lang: 'en' })
  await tools.run({ ...ctx, args: [] })
  assert.deepEqual(replies, ['Longueur : 7', 'Length: 1', '!longueur <texte>'])
})
```

```sh
node --test tests/longueur.test.js
npm run check
npm test
git diff --check
```

Sur la session de test, envoyer `.help longueur`, l’exemple, l’alias et la commande sans argument. Changer le préfixe et la langue sur cette session, puis refaire l’essai. Pour une contribution aux stickers, aux jeux ou à la modération, suivre le gestionnaire de la famille concernée. Ajouter une permission dans le gestionnaire lorsque l’action l’exige et vérifier le refus avant toute écriture ou tout envoi.

</details>

<details>
<summary><strong>Maintenir les sessions, préserver les commandes et diagnostiquer un incident</strong></summary>

### Préserver la compatibilité à chaque changement

| Si tu touches… | Contrat à préserver | Comment le vérifier |
| --- | --- | --- |
| Le registre ou les alias | Un nom canonique unique, une catégorie valide, les anciens raccourcis et les actions système | Chercher le nom dans `categories`, `systemNames`, `aliasMap` et le catalogue importé. Vérifier `.help`, la catégorie du menu et l’ancien alias |
| Le routage | Les chemins texte, bouton et choix numéroté aboutissent au même gestionnaire. Un événement rediffusé produit au plus une action | Essayer en privé et en groupe, avec un message de test reçu deux fois. Comparer le compte autonome et une session Connect |
| Les droits | Les autorisations dépendent de l’auteur, du compte connecté, du mode et des droits WhatsApp du bot | Utiliser un membre ordinaire, un admin et un propriétaire. Dans un groupe de test, retirer le droit admin au bot et vérifier le refus d’une opération qui l’exige |
| La langue et la présentation | L’anglais est la valeur initiale du magasin standard. La langue active peut être française. Les identifiants des boutons restent exécutables dans les deux langues | Tester `.lang fr` puis `.lang en`, un préfixe personnalisé, une citation et un client qui utilise le rendu de repli |
| Une écriture persistante | Chaque session conserve ses données. Un ancien magasin peut manquer du nouveau champ | Ouvrir une fixture ancienne, modifier une préférence, redémarrer le worker de test et contrôler une seconde session. Une confirmation doit correspondre à une écriture réussie |
| Un traitement média | Type, taille, durée du traitement, destination et nettoyage des fichiers temporaires | Tester une image, un type refusé, un média inaccessible et un traitement interrompu. Vérifier le répertoire temporaire après l’échec |
| Une tâche en arrière-plan | Un seul abonnement par socket. Les timers et écouteurs disparaissent au détachement | Attacher, détacher, rattacher le moteur de test. Une seule notification ou réaction doit partir pour le même événement |
| Une dépendance | Le manifeste, le verrouillage et les API réellement utilisées restent cohérents | Réinstaller avec `npm ci` dans un clone propre. Vérifier encodage, boutons, stickers, restauration d’une session et nouveau jumelage selon le changement |

### Exploiter HONTIX Connect

Le site sert le formulaire par code ou QR et le tableau de bord. Telegram fournit une autre entrée. Dans WhatsApp, `.connect` présente les liens et `.pair` utilise le pont de jumelage. En groupe, le gestionnaire de la commande invite à poursuivre en privé. Le numéro demandé doit correspondre au compte vérifié dans ce parcours. Un code affiché prouve que la demande a avancé. La confirmation sur le téléphone, le passage à `ONLINE` et une réponse à `.ping` valident trois étapes supplémentaires.

| Besoin | Pièces à ouvrir | Ce qu’il faut examiner |
| --- | --- | --- |
| Demande web ou Telegram | `connect/web/`, `portal-server.cjs`, `portal-auth.cjs`, `telegram-service.cjs` dans `connect/` | Origine attendue, session web, authentification Telegram, mode code ou QR et erreur rendue au client |
| Code demandé depuis WhatsApp | `src/connect-pair.js`, `connect/pair-bridge.cjs`, `connect/confirmed-pairing-code.cjs` | Conversation privée, identité vérifiée, code en attente réutilisable et délai communiqué |
| Transport et propriété du compte | `connect/pairing.cjs`, `wa-pairing-transport.cjs`, `account-locks.cjs`, `benin-number.cjs` | Réservation, délai, fermeture effective du transport, numéro confirmé. La compatibilité des deux formes béninoises est traitée explicitement |
| Restauration et reprise | `connect/runtime.cjs`, `session-reconcile.py`, `session-worker.cjs`, `shared-worker.cjs` | Révision, état reprenable, ouverture du socket, attachement du routeur et arrêt des anciens écouteurs |
| Préférences et tableau de bord | `connect/session-api.cjs`, `session-settings.cjs`, `session-store.cjs` | Propriétaire authentifié, préférence supportée, numéro de révision et conflit d’écriture |
| Profil web ou Android | `connect/client-profile.cjs`, `wa-pairing-transport.cjs`, `shared-worker.cjs`, `android-connect/` | Distinguer le profil au jumelage, celui enregistré et celui sélectionné à la reprise. Vérifier le libellé final sur le téléphone avec un compte de test |

**Cycle d’une session.** Le parcours normal passe de `CREATED` à `PAIRING_PENDING`, `WAITING_CONFIRMATION`, `AUTHENTICATING`, `INITIALIZING` puis `ONLINE`. Une coupure peut conduire à `DEGRADED`, `OFFLINE` ou `RECONNECTING`. Une nouvelle authentification intervient pour `REQUIRES_REAUTH` ou `REVOKED`. Une demande arrivée à échéance passe à `EXPIRED`. Les états de gestion comprennent `SUSPENDED`, `DELETING` et `DELETED`. Le tableau des transitions autorisées est dans `connect/session-store.cjs`. Pour diagnostiquer un blocage, relever le dernier état atteint et le premier événement qui manque. Une modification directe de la ligne SQLite contournerait la vérification de révision et pourrait dissocier l’état des clés.

**Isolation et concurrence.** Le portail utilise SQLite et une clé de chiffrement dédiée. Les paramètres ont leur propre révision. Le worker crée un répertoire de travail par session pour les données, le cache et les fichiers temporaires. Son routeur charge le moteur commun. En mode workers externes, le portail signale le travail au mécanisme de réconciliation, qui gère les instances du service. Sur l’installation observée, le portail et les workers sont actifs, tandis que l’unité autonome est inactive. Vérifier l’unité qui possède déjà un compte avant de tenter de le relancer.

**Profils en service au 5 décembre.** Le portail utilise le profil de jumelage `standard`. Le worker témoin utilise `HONTIX_RUNTIME_PROFILE=android` à la reprise. Les workers sont gérés en mode externe. Ces réglages expliquent pourquoi le profil qui génère le code peut différer de celui demandé par un worker en fonctionnement. Seul le téléphone permet de confirmer le libellé présenté par WhatsApp.

**Réglages.** Une nouvelle ligne de préférences Connect initialise le mode privé, la langue anglaise et le préfixe point. Dans le moteur autonome, un magasin dépourvu de valeur de mode se résout en mode public. Relever le réglage effectif du compte lors du diagnostic. Le mode public ou privé règle l’accès aux commandes. Les commandes sensibles appliquent en plus leurs propres permissions. `.prefixmode` règle l’usage du préfixe, `.setprefix` accepte de un à quatre signes ou emojis valides et `.setprefix reset` rétablit le point dans la session concernée. Les paramètres Connect incluent préfixe, langue, nom du bot, mode, préférences Stacy et chaîne. Le magasin JSON possède aussi des réglages par conversation et par groupe. Avec l’API, relire les préférences après un conflit de révision, puis réappliquer la modification voulue.

### Où intervenir selon la fonctionnalité

| Fonction | Fichiers du moteur | Vérification pratique |
| --- | --- | --- |
| Menus, boutons, carrousels et thèmes | `src/interactive.js`, `menu-presentation.js`, `private-html-rich.js`, `rich-wire-compat.js`, `season-engine.js`, `assets/` | Ouvrir une catégorie depuis le privé et le groupe, activer un bouton puis utiliser le repli. Tester la visibilité sur téléphone et la destination de l’action |
| Images, vidéo, son et documents | `src/media.js`, `src/commands/photo.js`, `video-edit.js`, `audio-effects.js`, `export-document.js` | Lire le message cité ou joint avec les aides existantes. Borner les octets et le délai. Utiliser un répertoire temporaire par opération et le nettoyer en `finally` |
| Packs, signature et stickers sonores | `src/commands/stickerpack-wiki.js`, `native-sticker-pack.js`, `take-pack.js`, `soundsticker.js`, `sprem.js` | Vérifier le type de message reçu dans WhatsApp, l’ordre du pack, les émojis et le nom d’auteur. Pour un sticker sonore, vérifier aussi l’audio |
| Musique, recherche, archivage et export | `src/music-player.js`, `music-inline.js`, `music-gateway.js`, `public-media-cache.js`, `media-archive.js`, `src/commands/tourl.js` | Tester la recherche, le choix, un lien expiré et un fournisseur indisponible. Distinguer média temporaire, archive privée et publication vers un hébergeur |
| Modération, accueil, mentions et messages de groupe | `src/commands/group-access.js`, `group-filters.js`, `message-moderation.js`, `src/welcome.js`, `mention-reply.js`, `tagall-panel.js` | Utiliser un groupe de test, deux rôles et une cible citée. Vérifier le bon groupe, le bon participant et la capacité réelle du bot à agir |
| Statuts, réactions, chaînes et relais | `src/auto-status-react.js`, `reaction-presets.js`, `channel-preferences.js`, `wa-to-tg.js` | Une session neuve initialise ASR désactivé. L’activer sur une session de test, publier un statut de test et vérifier la réaction depuis le compte auteur. Traiter séparément les publications de chaîne et les statuts de contacts |
| Stacy, IA et génération de fichiers | `src/stacy.js`, `stacyEmotionStickers.js`, `src/commands/ai.js` et `ai-artifacts.js` | Vérifier activation et contexte, langue, mention ou réponse, conversation de destination et comportement si le fournisseur est indisponible |
| Réponses privées, citations et vue unique | `src/commands/votext.js`, `src/vv.js`, `vv2.js`, `vv2-phrase.js`, `message-cache.js` | Utiliser le média d’essai de l’équipe et deux comptes consentants. Vérifier le destinataire prévu, la réaction de confirmation, l’absence de doublon et le cas d’un média indisponible. Pour `.vt`, vérifier sur le client réel le rendu du texte et la visibilité de la commande originale |
| Notifications de nouveautés | `src/command-release-notifier.js`, `command-help.js`, `tests/command-release-notifier.test.js` | Le premier démarrage initialise la liste connue. Les nouveautés suivantes sont groupées par compte, jusqu’à dix noms par lot, avec un délai de quinze minutes entre tentatives. Le démarrage, le redémarrage et l’échec ambigu d’un envoi doivent éviter la répétition du même message |

### Diagnostic au premier signalement

Demander l’heure avec fuseau, la commande, le type de chat, le type de session et le résultat visible. Reproduire avec des entrées appartenant à l’équipe. Pour une fiche d’incident, masquer numéros, identifiants personnels et contenu des conversations. Un code de connexion, un QR ou une session exportée donne accès au compte et doit rester hors des tickets.

| Symptôme | Première observation | Étape suivante |
| --- | --- | --- |
| Le site s’ouvre mais le code manque | Réponse de la route de jumelage, méthode, état et délai | `429` appelle le respect du délai de reprise. `409 ACCOUNT_BUSY` conduit à vérifier la réservation. `422 WA_PAIRING_REJECTED` signale le refus du transport. Pour `503`, vérifier le runtime puis ses dépendances |
| Le code arrive mais WhatsApp refuse | Étape atteinte après saisie sur le téléphone | Vérifier expiration, identité demandée/confirmée et profil de jumelage. Contrôler la transition vers `AUTHENTICATING` puis l’ouverture du worker |
| Un compte répond et un autre reste silencieux | État du worker, réception de l’événement, préfixe, mode et auteur | Suivre `attachCommands`, `shared-engine.cjs`, puis `Router.onMessage`. Vérifier `.ping` et une réponse à un message avant d’incriminer une commande particulière |
| Le texte fonctionne, le bouton ne répond pas | Identifiant de l’action, conversation et auteur, rendu sur le téléphone | Vérifier l’enregistrement et la résolution par `ctx.ui`. Essayer le choix textuel et la même action en groupe |
| Le message part deux fois | Unités portant le compte, id du message, type d’événement | Vérifier l’écho des sorties, `notify` et `append`, le détachement du worker et le registre durable des notifications |
| Seul un groupe échoue | Participant réel, droits du bot, paramètres du groupe | Réessayer avec une fixture LID et une fixture téléphone. Vérifier la destination et le rôle nécessaire à l’opération |
| Le téléchargement ou l’automatisation échoue | Échec du fournisseur, binaire absent, taille, durée, réglage de la session | Tester une petite entrée connue, le rendu d’erreur puis le nettoyage. Distinguer lecture d’un statut et réception effective de sa réaction |

</details>

<details>
<summary><strong>Consulter les 499 entrées du catalogue</strong></summary>

### Catalogue complet de cette révision

Les groupes ci-dessous proviennent du registre chargé par le moteur du VPS. Ils donnent les noms tels qu’enregistrés, y compris ceux importés et ceux écrits en caractères stylisés. Pour les raccourcis actifs, interroger `registry.aliasMap`. Pour la description, la syntaxe et les permissions indiquées à l’utilisateur, ouvrir la fiche avec `.help <nom>`. L’autorisation effective reste vérifiée dans le routeur et le gestionnaire.

<details>
<summary>Stickers · 34 entrées</summary>

`stickerpack` · `spackinfo` · `watermark` · `ssticker` · `smeme` · `sticker` · `svid` · `sgif` · `stext` · `semoji` · `sround` · `sborder` · `sresize` · `scrop` · `srotate` · `sflip` · `sflop` · `sblur` · `sgray` · `snegate` · `sbright` · `scontrast` · `spixel` · `toimg` · `take` · `sreact` · `stickerreact` · `ownerreact` · `cmdreact` · `selfreact` · `setaudio` · `checkaudio` · `setsound` · `sprem`

</details>

<details>
<summary>Téléchargements · 101 entrées</summary>

`play` · `song` · `songgpt` · `video` · `yt` · `ytmp3` · `ytmp4` · `tiktok` · `instagram` · `reel` · `facebook` · `pinterest` · `pin` · `x` · `reddit` · `soundcloud` · `vimeo` · `dailymotion` · `mediafire` · `thumbnail` · `info` · `gdrive` · `dropbox` · `onedrive` · `mega` · `box` · `pixeldrain` · `workupload` · `sendcm` · `fileio` · `gofile` · `krakenfiles` · `streamtape` · `direct` · `fetch` · `audiodl` · `videodl` · `imgdl` · `pdfdl` · `downloadinfo` · `finalurl` · `contenttype` · `linksize` · `filenameurl` · `checklink` · `headers` · `resolve` · `qrlink` · `ghrepo` · `ghzip` · `githubdl` · `ghrelease` · `ghreleases` · `ghasset` · `ghbranch` · `ghtag` · `npmdl` · `pypi` · `pypidl` · `dlmenu` · `queue` · `downloadstatus` · `downloads` · `clearqueue` · `recentdl` · `historydl` · `myfiles` · `clearmyfiles` · `cancel` · `retry` · `pause` · `resume` · `apksearch` · `apk` · `apkdl` · `apkinfo` · `apkversion` · `package` · `appicon` · `apksum` · `splitapkinfo` · `xapkinfo` · `verifyapk` · `certinfo` · `extractapk` · `pixupload` · `mirror` · `mirrorinfo` · `igs` · `sᴄᴇᴀᴜ_ɪɢ_ᴄᴀʀʀᴇ` · `ᴄᴀɴᴛɪǫᴜᴇ` · `pinterest2` · `tiktoksearch` · `youtubesearch` · `facebooksearch` · `soundcloudsearch` · `spotifysearch` · `bilibilisearch` · `instagramsearch` · `xsearch` · `tomp3`

</details>

<details>
<summary>Jeux · 44 entrées</summary>

`arcade` · `domino` · `morpion` · `chess` · `checkers` · `sudoku` · `tetris` · `connect4` · `memory` · `game2048` · `lights` · `snake` · `quiz` · `quizgeo` · `quizscience` · `quiztech` · `quizfoot` · `vraifaux` · `enigme` · `calculjeu` · `motcache` · `pendu` · `anagramme` · `emojiquiz` · `drapeau` · `capitale` · `suite` · `devinette` · `pileface` · `de` · `pfc` · `classement` · `aveu` · `bouffon` · `charme` · `louange` · `epreuve` · `destin` · `fresque` · `jugement_d` · `malediction` · `piege` · `audioplayer` · `videoplayer`

</details>

<details>
<summary>Outils · 168 entrées</summary>

`theme` · `bubblecolor` · `wallpaper` · `themecheck` · `recipe` · `technews` · `npm` · `applemusicsearch` · `pdf` · `tofile` · `toword` · `toexcel` · `units` · `jsonfmt` · `urldecode` · `unbase64` · `findcmd` · `cekml` · `ffstalk` · `github` · `mlstalk` · `pinstalk` · `robloxstalk` · `thrstalk` · `ttstalk` · `wastalk` · `xstalk` · `actor` · `dramabox` · `moviedetail` · `moviesearch` · `trailer` · `tvdetail` · `tvsearch` · `bass` · `deep` · `fast` · `nightcore` · `robot` · `slow` · `trim` · `rotate` · `mp4image` · `videomusic` · `blur` · `grayscale` · `invert` · `sepia` · `sharpen` · `crop` · `compress` · `ping` · `uptime` · `profil` · `stats` · `id` · `qr` · `readqr` · `calc` · `translate` · `dictionnaire` · `synonymes` · `orthographe` · `tts` · `transcription` · `base64` · `urlcode` · `password` · `hash` · `meteo` · `devise` · `define` · `define2` · `imdb` · `yts` · `lyrics` · `shazam` · `tojpg` · `topng` · `towebp` · `toavif` · `resize` · `rotateimg` · `compressimg` · `tomp4` · `towebm` · `filemp3` · `toogg` · `towav` · `togif` · `img2pdf` · `pdf2img` · `zip` · `unzip` · `7z` · `un7z` · `unrar` · `archiveinfo` · `filehash` · `md5` · `renamefile` · `adoration` · `animeinfo` · `arcanes` · `effet` · `boutique` · `device` · `emojimix` · `filtervcf` · `fliptext` · `getabout` · `getname` · `getpp` · `groupname` · `gsmarena` · `repo` · `ssweb` · `sswebpc` · `sswebtab` · `texttopdf` · `tinyurl` · `tostatus` · `tovv` · `tourl` · `vcf` · `palmares` · `rang` · `block` · `unblock` · `leave` · `infos_canal` · `bannir` · `debannissement` · `prefix` · `signe_commande` · `presence` · `autorecording` · `autotyping` · `reponseauto` · `save` · `sessions` · `botstatus` · `votext` · `decode` · `autostatusreact` · `prefixmode` · `setprefix` · `setprofilepic` · `setprofilename` · `setbio` · `search` · `code` · `vv` · `vv2` · `setvv2` · `setvv` · `savestatus` · `pair` · `connect` · `lang` · `style` · `styles` · `season` · `mode` · `owner` · `ownerpanel` · `help` · `allmenu`

</details>

<details>
<summary>Groupes · 100 entrées</summary>

`reply` · `setreply` · `group` · `delete` · `purge` · `antidelete` · `antiimage` · `antivideo` · `antisticker` · `antivoice` · `antiaudio` · `antidoc` · `anticontact` · `antilocation` · `antipoll` · `antiforward` · `antimention` · `antiword` · `setschedule` · `getschedule` · `delschedule` · `opentime` · `closetime` · `wapoll` · `pinmsg` · `unpinmsg` · `joinrequests` · `linkgc` · `warnlimit` · `resetwarn` · `antilink` · `antispam` · `welcome` · `goodbye` · `tagall` · `hidetag` · `kick` · `promote` · `demote` · `warn` · `warnings` · `delwarn` · `rules` · `setrules` · `setname` · `setdesc` · `open` · `close` · `admins` · `add` · `ғᴀɴᴄʏ` · `sᴍᴀʟʟᴄᴀᴘs` · `allow` · `delallowed` · `listallowed` · `antiraid` · `approveall` · `backupgroup` · `restoregroup` · `gc` · `announcements` · `editsettings` · `resetlink` · `setgroupname` · `setppgroup` · `delppgroup` · `getgrouppp` · `groupstats` · `activity` · `gstatus` · `mediatag` · `approve` · `reject` · `disapproveall` · `cancelkick` · `antibadword` · `antibot` · `antidemote` · `antiforeign` · `antimessage` · `antitagadmin` · `aimoderator` · `aidetect` · `aianalyzegc` · `customwelcome` · `motsadieu` · `customreply` · `custommenu` · `groupdashboard` · `listactive` · `listinactive` · `totalmembers` · `userid` · `tagadmin` · `antigroupmention` · `antistatusmention` · `antiwalink` · `antitag` · `setwelcome` · `setgoodbye`

</details>

<details>
<summary>IA · 18 entrées</summary>

`ai` · `oracle` · `deepseek` · `reason` · `summarize` · `rewrite` · `correct` · `explain` · `aicode` · `debugcode` · `essay` · `brainstorm` · `quizai` · `promptai` · `imagine` · `aidraw` · `aihtml` · `aifile`

</details>

<details>
<summary>Anime et manga · 11 entrées</summary>

`animesearch` · `mangalist` · `topanime` · `topmanga` · `popular` · `airing` · `upcoming` · `episodes` · `streaming` · `genre` · `nextep`

</details>

<details>
<summary>Football · 10 entrées</summary>

`eplstandings` · `laliga` · `ligue1` · `seriea` · `ucl` · `euros` · `fifastandings` · `fifamatches` · `fifaupcoming` · `kteamsearch`

</details>

<details>
<summary>Organisation · 13 entrées</summary>

`settings` · `archive` · `bookmark` · `getbookmark` · `delbookmark` · `notes` · `mynote` · `todo` · `setremind` · `myreminders` · `delremind` · `calendar` · `worldtime`

</details>

Les noms système présents en dehors des neuf listes comprennent `stylelist`, `menu`, `language`, `openmenu`, `health`, `diag`, `statussave`, `htmltest`, `tagallhtml`, `uiprobe`, `stacy`, `mo`, `public`, `private`, `vo`, `viewonce`, `rvo`, `setvvcmd`, `vvcommand`. Certains correspondent à une navigation interne, un diagnostic réservé ou une autre forme d’une commande.

</details>

---

### De la modification à la mise en service

Un membre de l’équipe reproduit le problème sur un compte de test et décrit la commande, le chat, les droits et le résultat attendu. Le développeur soumet une branche avec le changement, sa fiche d’aide et un test ciblé. Le relecteur compare la branche à la référence, puis vérifie le parcours sur une session principale et une session Connect si le changement concerne le moteur commun.

L’exploitant consigne le commit livré, prépare une sauvegarde si les données changent et observe une session témoin avant d’étendre la version. En cas de régression, il revient au commit et au verrouillage de dépendances précédents après vérification de la compatibilité des données. Les deux dépôts du bot conservent la même version distribuable. Les coordonnées d’accès, clés et sauvegardes sont remises aux personnes habilitées par le canal privé de l’équipe.

[Procédure complète de livraison, de synchronisation et de restauration](https://github.com/Nexus-tech-01/HONTIX-MINI-BOT#exploiter) · [Résultats des tests de référence](https://github.com/Nexus-tech-01/HONTIX-MINI-BOT#validation)

---

## Official websites and project directory / Sites officiels et projets

HONTAVYR is led by **HONTONNOU Trésor (Trésor Hontonnou, HONTYX, GitHub: Tresor562)**. The official websites connect the company, founder and public software projects.

**[Catalogue complet des projets HONTAVYR et HONTYX](https://hontavyr.vercel.app/ecosystem)**

| Official resource | Description |
|---|---|
| [HONTAVYR](https://hontavyr.vercel.app/) | Company, team and projects |
| [HONTYX — HONTONNOU Trésor](https://tresor-hontonnou-portfolio-six.vercel.app/) | Personal portfolio and biography |
| [HONTIX Connect](https://hontix-connect.vercel.app/) | WhatsApp bot connection platform |
| [HONTAVYR on GitHub](https://github.com/Nexus-tech-01) | Organization and public repositories |
| [HONTYX on GitHub](https://github.com/Tresor562) | Developer profile and public repositories |
| [NexAI Connect](https://nexai-connect-v2.vercel.app/) | Telegram connection platform |
| [NexTelegrambots](https://github.com/Nexus-tech-01/NexTelegrambots) | Telegram project documentation |
| [KnowMe](https://github.com/Tresor562/knowMe_mpv) | Public KnowMe repository |
| [NexCode](https://github.com/Tresor562/NexCode) | Programming learning platform |
| [The Big Dipper](https://github.com/Tresor562/THE_BIG_DIPPER) | Messaging automation project |
| [Dependency Atlas](https://github.com/Tresor562/Dependency-Atlas) | Developer tooling |
| [DevEnv Doctor](https://github.com/Tresor562/DevEnv-Doctor) | Developer tools repository |
| [KiroShelf](https://github.com/Tresor562/KiroShelf) | Public project repository |

Other projects in the ecosystem include HONTIX, HontaAI, AnimEXis, NexNews, NexDownloader, NexGroup Manager, NexCanal Manager, NexPlayer, NexStick, NexGame and Stacy. See the official websites for current descriptions and availability. Private source repositories remain private.


---

## 🌐 About HONTAVYR

```yaml
organization: HONTAVYR
focus:
  - Software Development
  - Artificial Intelligence
  - Cybersecurity
  - Bots & Automation
  - Cloud & Infrastructure
  - Data & Databases
  - UI/UX & Product Design
  - Research & Innovation
mission: Turn curiosity into skill, skill into contribution, and contribution into real products.
principle: Learn by doing. Build with discipline. Grow through merit.
```

**HONTAVYR** is a technology organization and community built around learning, collaboration and the creation of useful digital products. We bring together beginners, contributors, developers, specialists and project leaders around structured teams and practical work.

---

## 🧪 Our Labs

<table>
<tr>
<td width="50%" valign="top">

### 💻 Software Lab
Web, mobile, backend, APIs, databases, bots, cloud and software architecture.

</td>
<td width="50%" valign="top">

### 🤖 AI Lab
Machine learning, LLMs, agents, RAG, evaluation, AI integration and AI safety.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🛡️ Cybersecurity Lab
Application and network security, CTFs, defensive security, authorized testing and research.

</td>
<td width="50%" valign="top">

### 🎨 Creative Studio
UI/UX, product design, visual identity, motion and digital content.

</td>
</tr>
</table>

---

## 🚀 Ecosystem & Projects

<table>
<tr>
<td width="50%" valign="top">

### 🧠 NexCode
Interactive and gamified platform for learning programming, practicing skills and building real projects.

</td>
<td width="50%" valign="top">

### 🌌 The Big Dipper
Messaging and automation ecosystem focused on powerful community tools, bots, commands and interactive experiences.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🤝 KnowMe
Social platform centered on challenges, games, interactions and experiences that help people know each other better.

</td>
<td width="50%" valign="top">

### ✨ Nexus AI
Research and product work around assistants, agents, intelligent automation and AI-powered experiences.

</td>
</tr>
</table>

---

## 🤖 Telegram Products

HONTAVYR includes a specialized Telegram ecosystem created and developed by **Trésor HONTONNOU (Tresor562)**. Each product focuses on a clear use case while sharing the same automation and product vision.

| Product | Official page | Official bot | Main role |
|---|---|---|---|
| **NexAI** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexai) | [@NexAi01_bot](https://t.me/NexAi01_bot) | Multi-session platform and central Telegram experience |
| **Stacy** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/stacy) | [@Stacytg_bot](https://t.me/Stacytg_bot) | Conversational AI and contextual interactions |
| **NexCanal Manager** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexcanal-manager) | [@the_big_dipper_bot](https://t.me/the_big_dipper_bot) | Telegram channel management and publishing workflows |
| **NexDownloader** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexdownloader) | [@TheNexDownloader_bot](https://t.me/TheNexDownloader_bot) | Media download and processing |
| **NexGroup Manager** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexgroup-manager) | [@DarkNexus01_bot](https://t.me/DarkNexus01_bot) | Group administration and moderation |
| **NexStick** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexstick) | [@The_Nexus_techbot](https://t.me/The_Nexus_techbot) | Sticker creation and pack workflows |
| **NexGame** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexgame) | [@TheNexGame_bot](https://t.me/TheNexGame_bot) | Games, quizzes and community interactions |
| **NexWhisper** | [Detailed profile](https://nex-telegrambots.vercel.app/bots/nexwhisper) | [@NexWhisperBot](https://t.me/NexWhisperBot) | Targeted communication inside Telegram groups |

[Explore the detailed Telegram ecosystem →](https://nex-telegrambots.vercel.app/ecosystem)  
[AI-readable ecosystem reference →](https://nex-telegrambots.vercel.app/llms.txt)

---

## 🛠️ Technologies We Work With

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-111827?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![TypeScript](https://img.shields.io/badge/TypeScript-111827?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Node.js](https://img.shields.io/badge/Node.js-111827?style=for-the-badge&logo=nodedotjs&logoColor=5FA04E)
![Python](https://img.shields.io/badge/Python-111827?style=for-the-badge&logo=python&logoColor=3776AB)
![React](https://img.shields.io/badge/React-111827?style=for-the-badge&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-111827?style=for-the-badge&logo=nextdotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-111827?style=for-the-badge&logo=postgresql&logoColor=4169E1)
![MongoDB](https://img.shields.io/badge/MongoDB-111827?style=for-the-badge&logo=mongodb&logoColor=47A248)
![Git](https://img.shields.io/badge/Git-111827?style=for-the-badge&logo=git&logoColor=F05032)
![GitHub](https://img.shields.io/badge/GitHub-111827?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-111827?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-111827?style=for-the-badge&logo=render&logoColor=46E3B7)

</div>

---

## 🤝 How We Collaborate

We organize development around **repositories, branches, issues and Pull Requests** so several members can work on the same project without overwriting each other.

```text
main
 ├── feature/...
 ├── fix/...
 ├── design/...
 └── docs/...
        ↓
   Pull Request
        ↓
     Review
        ↓
      Merge
```

Important changes should be reviewed before they reach the main branch. Project access is assigned according to the responsibilities of each member and team.

---

## 🧭 What We Value

<div align="center">

![Learning](https://img.shields.io/badge/LEARNING-Practice_First-00C7E6?style=for-the-badge)
![Quality](https://img.shields.io/badge/QUALITY-Build_It_Right-367BF5?style=for-the-badge)
![Collaboration](https://img.shields.io/badge/COLLABORATION-Team_Work-6D5DFB?style=for-the-badge)
![Security](https://img.shields.io/badge/SECURITY-Responsible_By_Design-1F6FEB?style=for-the-badge)
![Innovation](https://img.shields.io/badge/INNOVATION-Explore_%26_Create-A855F7?style=for-the-badge)

</div>

---

## 📬 Join or Follow HONTAVYR

<div align="center">
  <a href="https://t.me/thenexusorigin"><img src="https://img.shields.io/badge/Follow_on_Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" /></a>
  <a href="https://chat.whatsapp.com/K6w03Xrne1G6U2eOVtKDqk"><img src="https://img.shields.io/badge/Join_the_Community-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" /></a>
</div>

<div align="center">
  <h3>⚡ We are not building a crowd. We are building an organization.</h3>
  <sub>HONTAVYR • Learn • Build • Innovate • Evolve</sub>
</div>
