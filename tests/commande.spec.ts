import { test, expect } from '@playwright/test';

// À MODIFIER : ton compte créé à la main
const EMAIL = 'qa.demo.souhir2026@example.com';
const MOT_DE_PASSE = '123456789';

test('passer une commande complète', async ({ page }) => {
    test.setTimeout(120000);

    // 1. Se connecter
    await page.goto('https://automationexercise.com/login', {
        waitUntil: 'domcontentloaded',
    });
    await page.locator('[data-qa="login-email"]').fill(EMAIL);
    await page.locator('[data-qa="login-password"]').fill(MOT_DE_PASSE);
    await page.locator('[data-qa="login-button"]').click();
    await expect(page.getByText('Logged in as')).toBeVisible();

    // 2. Ajouter le premier produit au panier
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });
    const premierProduit = page.locator('.features_items .product-image-wrapper').first();
    await premierProduit.hover();
    await premierProduit.locator('.overlay-content .add-to-cart').click();
    await page.getByRole('link', { name: 'View Cart' }).click();

    // 3. Passer à la caisse
    await page.getByText('Proceed To Checkout').click();

    // 4. Écrire un commentaire puis cliquer sur "Place Order"
    await page.locator('textarea[name="message"]').fill('Commande de test');
    await page.getByRole('link', { name: 'Place Order' }).click();

    // 5. Remplir la fausse carte bancaire
    await page.locator('[data-qa="name-on-card"]').fill('Souhir Test');
    await page.locator('[data-qa="card-number"]').fill('4111111111111111');
    await page.locator('[data-qa="cvc"]').fill('123');
    await page.locator('[data-qa="expiry-month"]').fill('12');
    await page.locator('[data-qa="expiry-year"]').fill('2030');

    // 6. Payer
    await page.locator('[data-qa="pay-button"]').click();

    // 7. Vérifier que la commande est confirmée
    await expect(page.getByText('Order Placed!')).toBeVisible();
});