import { test, expect } from '@playwright/test';

test('la page d\'accueil s\'affiche', async ({ page }) => {
    test.setTimeout(60000); // on laisse 60 secondes au lieu de 30

    // 1. Ouvrir le site (sans attendre les publicités)
    await page.goto('https://automationexercise.com', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Vérifier que le titre de l'onglet contient "Automation Exercise"
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3. Vérifier que le bouton "Signup / Login" est visible
    await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
});