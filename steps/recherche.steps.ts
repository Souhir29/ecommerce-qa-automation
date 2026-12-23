import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('je suis sur la page des produits', async ({ page }) => {
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });
});

When('je recherche le produit {string}', async ({ page }, produit: string) => {
    await page.locator('#search_product').fill(produit);
    await page.locator('#submit_search').click();
});

Then('des produits correspondants sont affichés', async ({ page }) => {
    await expect(page.getByText('Searched Products')).toBeVisible();
    await expect(
        page.locator('.features_items .product-image-wrapper').first()
    ).toBeVisible();
});