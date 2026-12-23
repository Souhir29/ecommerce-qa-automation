# language: fr
Fonctionnalité: Panier

  Scénario: Ajouter un produit au panier
    Soit je suis sur la page des produits
    Quand j'ajoute le premier produit au panier
    Et je clique sur View Cart
    Alors le panier contient 1 produit

  Scénario: Supprimer un produit du panier
    Soit je suis sur la page des produits
    Quand j'ajoute le premier produit au panier
    Et je clique sur View Cart
    Et je supprime le premier produit du panier
    Alors le panier est vide