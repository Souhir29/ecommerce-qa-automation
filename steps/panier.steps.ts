import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { When, Then } = createBdd();

When("j'ajoute le premier produit au panier", async ({ page }) => {
    const premierProduit = page.locator('.features_items .product-image-wrapper').first();
    await premierProduit.hover();
    await premierProduit.locator('.overlay-content .add-to-cart').click();
});

When('je clique sur View Cart', async ({ page }) => {
    await page.getByRole('link', { name: 'View Cart' }).click();
});

When('je supprime le premier produit du panier', async ({ page }) => {
    await page.locator('.cart_quantity_delete').first().click();
});

Then('le panier contient {int} produit(s)', async ({ page }, nombre: number) => {
    await expect(page.locator('.cart_quantity_delete')).toHaveCount(nombre);
});

Then('le panier est vide', async ({ page }) => {
    await expect(page.locator('#empty_cart')).toBeVisible();
});