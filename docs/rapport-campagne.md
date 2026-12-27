# Rapport de campagne de test

**Projet** : Tests automatisés d'une application e-commerce (site de démonstration Automation Exercise)
**Auteure** : Souhir Guedda
**Date** : 27/12/2026

---

## 1. Objectif

Vérifier que les fonctions principales du site fonctionnent (inscription, connexion, recherche, panier, commande) et que l'API répond correctement, puis automatiser ces vérifications pour pouvoir les relancer à chaque modification.

## 2. Périmètre et outils

| Partie testée | Outil | Nombre |
|---|---|---|
| Parcours du site (code) | Playwright + TypeScript | 8 tests |
| Parcours du site (scénarios lisibles) | Gherkin avec playwright-bdd | 8 scénarios |
| API | Postman, lancé par Newman | 8 requêtes, 20 vérifications |
| Suivi des cas et des anomalies | Jira | tickets du sprint |
| Lancement automatique | Jenkins (installé sur mon ordinateur) | 1 pipeline |
| Code et historique | Git, GitHub | |

Les 8 tests en code et les 8 scénarios Gherkin couvrent les mêmes 8 parcours : accueil, connexion valide, connexion refusée, recherche, inscription, ajout au panier, suppression du panier, commande complète.

Environnement : Windows, navigateur Chromium, Node.js 20.17. Le site testé est un site de démonstration public, pas une vraie boutique.

## 3. Résultats du dernier build Jenkins (réussi)

| Série | Exécutés | Réussis | Échoués | Durée |
|---|---|---|---|---|
| API (Newman) | 8 requêtes (20 vérifications) | 20 | 0 | 8,8 s |
| Playwright (code) | 8 | 8 | 0 | 39,3 s |
| Gherkin | 8 | 8 | 0 | 16,3 s |

**Taux de réussite du dernier build : 100 %** (aucun test signalé comme instable).

## 4. Historique des builds

- **Build 1 : échec.** Jenkins cherchait la branche `master`, alors que le dépôt utilise `main`. Corrigé dans la configuration.
- **Build 2 : réussi**, mais un test d'inscription a échoué une première fois (message « Account Created! » non trouvé à temps), puis réussi à la relance automatique. Playwright l'a signalé comme instable (« flaky »).
- **Build avec les tests API : échec.** Une requête de la collection Postman avait une adresse vide dans le fichier exporté. Newman l'a détecté ; la collection a été corrigée et exportée de nouveau.
- **Build suivant : réussi.**
- **Dernier build, après l'ajout d'un délai maximal plus long (90 s) au test d'inscription : réussi, sans test instable.**

## 5. Anomalies trouvées

| Réf. | Description | Gravité | Source |
|---|---|---|---|
| SCRUM-13 | Le formulaire de paiement accepte un numéro de carte contenant des lettres (`abcdabcdabcdabcd`). | Haute | test manuel |
| SCRUM-14 | Le formulaire de paiement accepte une date d'expiration déjà passée (`01/2020`). | Haute | test manuel |

**Observation sur l'API** : quand la requête est incorrecte (paramètre manquant, mauvais mot de passe, mauvaise méthode), le serveur répond avec le statut HTTP 200 (« succès »), et l'erreur (400, 404, 405) n'apparaît que dans le contenu de la réponse (`responseCode`). Mes vérifications testent donc les deux niveaux. Ce comportement peut tromper un client qui ne regarde que le statut HTTP.

## 6. Points d'attention

- **Stabilité** : un test a été instable une fois ; le dernier build n'en signale aucun, mais un seul build ne suffit pas pour affirmer que le problème est réglé.
- **Site de démonstration** : les publicités ralentissent les pages, ce qui oblige à attendre `domcontentloaded` au lieu du chargement complet.
- **Cas non couvert** : le paiement avec un champ carte vide n'a pas été testé.
- **Données de test** : un compte de test unique est utilisé ; les identifiants sont fictifs et ne servent nulle part ailleurs.

## 7. Conclusion et suite

Au dernier build, les 24 exécutions automatiques (8 API, 8 code, 8 Gherkin) réussissent. Les deux anomalies de paiement restent à corriger côté site ; je ne les ai pas automatisées.

À faire ensuite : écrire un test automatique qui reproduit les deux anomalies de paiement, vérifier aussi le cas carte vide, et regrouper les identifiants de test dans un seul fichier.