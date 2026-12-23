import { test, expect } from '@playwright/test';

// À MODIFIER : ton compte créé à la main
const EMAIL = 'qa.demo.souhir2026@example.com';
const MOT_DE_PASSE = '123456789';

test('connexion réussie avec un compte valide', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Ouvrir la page de connexion
    await page.goto('https://automationexercise.com/login', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Remplir l'email et le mot de passe
    await page.locator('[data-qa="login-email"]').fill(EMAIL);
    await page.locator('[data-qa="login-password"]').fill(MOT_DE_PASSE);

    // 3. Cliquer sur "Login"
    await page.locator('[data-qa="login-button"]').click();

    // 4. Vérifier que je suis connectée
    await expect(page.getByText('Logged in as')).toBeVisible();
});