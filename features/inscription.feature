# language: fr
Fonctionnalité: Inscription

  Scénario: Créer un nouveau compte
    Soit je suis sur la page de connexion
    Quand je commence l'inscription avec le nom "Souhir Test" et un nouvel email
    Et je remplis le formulaire d'inscription
    Et je clique sur Create Account
    Alors je vois le message "Account Created!"
    Quand je clique sur Continue
    Alors je suis connectée au site