# Tests fonctionnels automatisés d'une application e-commerce

Projet de QA : tests d'interface et d'API sur le site de démonstration
[Automation Exercise](https://automationexercise.com), un site fait pour s'entraîner aux tests.

## Ce que le projet contient

| Partie | Outils | Contenu |
|---|---|---|
| Tests d'interface en code | Playwright, TypeScript | 8 tests (accueil, connexion, recherche, inscription, panier, commande) |
| Tests d'interface en Gherkin | Playwright, playwright-bdd | 8 scénarios en français, qui réutilisent des phrases communes |
| Tests d'API | Postman, Newman | 8 requêtes, 20 vérifications automatiques (cas valides et cas d'erreur) |
| Suivi des tests et anomalies | Jira | 8 cas de test (CT-01 à CT-08) et 2 anomalies |
| Intégration continue | Jenkins | Pipeline qui lance toutes les séries de tests et archive les rapports |

## Fonctionnalités testées

Page d'accueil, connexion (valide et refusée), recherche de produit, inscription, panier (ajout et suppression), commande avec paiement.

## Anomalies relevées

- **Paiement** : un numéro de carte non numérique est accepté (trouvé par test manuel).
- **Paiement** : une date d'expiration passée est acceptée (trouvée par test manuel).
- **API** : les erreurs sont renvoyées avec un statut HTTP 200, et le code d'erreur (400, 404, 405) n'est présent que dans le corps de la réponse (observé avec Postman).

Les deux anomalies de paiement ont été trouvées en explorant le site à la main, puis notées dans Jira. Elles ne sont pas encore couvertes par un test automatique.

Ces observations concernent un site de démonstration : le comportement peut être volontaire.

## Intégration continue (Jenkins)

Le fichier `Jenkinsfile` décrit un pipeline qui, à chaque build :

1. installe le projet ;
2. lance les tests d'API avec Newman ;
3. lance les tests Playwright en code ;
4. lance les scénarios Gherkin ;
5. archive les rapports.

Jenkins est installé en local sur mon ordinateur, pour ce projet d'entraînement.

## Rapport de campagne

Résultats des tests, historique des builds et anomalies : [docs/rapport-campagne.md](docs/rapport-campagne.md)

## Lancer le projet

Prérequis : Node.js.

```bash
npm install
npx playwright install chromium
```

Avant de lancer les tests de connexion et de commande, crée un compte de test sur le site, puis remplace `EMAIL` et `MOT_DE_PASSE` dans :
`steps/connexion.steps.ts`, `tests/connexion-valide.spec.ts` et `tests/commande.spec.ts`.

Tests en code :

```bash
npx playwright test --project=chromium
```

Tests Gherkin :

```bash
npx bddgen -c playwright.bdd.config.ts
npx playwright test -c playwright.bdd.config.ts
```

Rapport HTML :

```bash
npx playwright show-report
```

Tests d'API (dans Postman) : importer `postman/Automation Exercise API.postman_collection.json` et lancer la collection.

Tests d'API (en ligne de commande) :

```bash
npx newman run "postman/Automation Exercise API.postman_collection.json"
```

## Structure

- `tests/` : tests Playwright en TypeScript
- `features/` : scénarios Gherkin
- `steps/` : code associé à chaque phrase Gherkin
- `postman/` : collection de tests d'API
- `docs/` : rapport de campagne de test
- `Jenkinsfile` : pipeline d'intégration continue
- `playwright.config.ts` et `playwright.bdd.config.ts` : configurations

## Pistes d'amélioration

- Automatiser les deux anomalies de paiement et tester le cas « carte vide »
- Regrouper les identifiants de test dans un seul fichier
