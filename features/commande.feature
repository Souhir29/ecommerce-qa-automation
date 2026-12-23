# language: fr
Fonctionnalité: Commande

  Scénario: Passer une commande complète
    Soit je suis sur la page de connexion
    Quand je saisis les identifiants de mon compte de test
    Et je clique sur le bouton Login
    Et j'ouvre la page des produits
    Et j'ajoute le premier produit au panier
    Et je clique sur View Cart
    Et je clique sur Proceed To Checkout
    Et j'écris le commentaire "Commande de test"
    Et je clique sur Place Order
    Et je saisis les informations de la carte de test
    Et je clique sur Pay and Confirm Order
    Alors je vois le message "Order Placed!"