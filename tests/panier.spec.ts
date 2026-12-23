import { test, expect } from '@playwright/test';

test('ajouter un produit au panier', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Ouvrir la page des produits
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Passer la souris sur le premier produit, puis cliquer sur "Add to cart"
    const premierProduit = page.locator('.features_items .product-image-wrapper').first();
    await premierProduit.hover();
    await premierProduit.locator('.overlay-content .add-to-cart').click();

    // 3. Dans la fenêtre qui s'ouvre, cliquer sur "View Cart"
    await page.getByRole('link', { name: 'View Cart' }).click();

    // 4. Vérifier que le panier contient 1 produit (une croix de suppression = un produit)
    await expect(page.locator('.cart_quantity_delete')).toHaveCount(1);
});

test('supprimer un produit du panier', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Ajouter un produit (mêmes actions que le test précédent)
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });
    const premierProduit = page.locator('.features_items .product-image-wrapper').first();
    await premierProduit.hover();
    await premierProduit.locator('.overlay-content .add-to-cart').click();
    await page.getByRole('link', { name: 'View Cart' }).click();

    // 2. Supprimer le produit avec la croix
    await page.locator('.cart_quantity_delete').first().click();

    // 3. Vérifier que le panier est vide
    await expect(page.locator('#empty_cart')).toBeVisible();
});