# Tests fonctionnels automatisés d'une application e-commerce

Projet de QA : tests d'interface et d'API sur le site de démonstration
[Automation Exercise](https://automationexercise.com), un site fait pour s'entraîner aux tests.

## Ce que le projet contient

| Partie | Outils | Contenu |
|---|---|---|
| Tests d'interface en code | Playwright, TypeScript | 8 tests (accueil, connexion, recherche, inscription, panier, commande) |
| Tests d'interface en Gherkin | Playwright, playwright-bdd | 8 scénarios en français, qui réutilisent des phrases communes |
| Tests d'API | Postman | 8 requêtes avec vérifications automatiques (cas valides et cas d'erreur) |
| Suivi des tests et anomalies | Jira | 8 cas de test (CT-01 à CT-08) et 2 anomalies |

## Fonctionnalités testées

Page d'accueil, connexion (valide et refusée), recherche de produit, inscription, panier (ajout et suppression), commande avec paiement.

## Anomalies relevées

- **Paiement** : un numéro de carte non numérique est accepté.
- **Paiement** : une date d'expiration passée est acceptée.
- **API** : les erreurs sont renvoyées avec un statut HTTP 200, et le code d'erreur (400, 404, 405) n'est présent que dans le corps de la réponse.

Ces observations concernent un site de démonstration : le comportement peut être volontaire.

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

Tests d'API : importer `postman/Automation Exercise API.postman_collection.json` dans Postman et lancer la collection.

## Structure

- `tests/` : tests Playwright en TypeScript
- `features/` : scénarios Gherkin
- `steps/` : code associé à chaque phrase Gherkin
- `postman/` : collection de tests d'API
- `playwright.config.ts` et `playwright.bdd.config.ts` : configurations

## Prochaines étapes

- Pipeline d'intégration continue avec Jenkins
- Rapport de campagne de test
