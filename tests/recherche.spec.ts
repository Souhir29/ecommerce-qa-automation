import { test, expect } from '@playwright/test';

test('rechercher un produit', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Ouvrir la page des produits
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Écrire "Tshirt" dans la barre de recherche, puis cliquer sur la loupe
    await page.locator('#search_product').fill('Tshirt');
    await page.locator('#submit_search').click();

    // 3. Vérifier que le titre "Searched Products" s'affiche
    await expect(page.getByText('Searched Products')).toBeVisible();

    // 4. Vérifier qu'au moins un produit est affiché
    await expect(
        page.locator('.features_items .product-image-wrapper').first()
    ).toBeVisible();
});