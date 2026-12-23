# language: fr
Fonctionnalité: Connexion

  Scénario: Connexion refusée avec un mauvais mot de passe
    Soit je suis sur la page de connexion
    Quand je saisis l'email "faux.compte@test.com" et le mot de passe "mauvais123"
    Et je clique sur le bouton Login
    Alors je vois le message d'erreur "Your email or password is incorrect!"

  Scénario: Connexion réussie avec un compte valide
    Soit je suis sur la page de connexion
    Quand je saisis les identifiants de mon compte de test
    Et je clique sur le bouton Login
    Alors je suis connectée au site