import { test, expect } from '@playwright/test';

test('connexion refusée avec un mauvais mot de passe', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Ouvrir la page de connexion
    await page.goto('https://automationexercise.com/login', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Remplir l'email et le mot de passe (faux)
    await page.locator('[data-qa="login-email"]').fill('faux.compte@test.com');
    await page.locator('[data-qa="login-password"]').fill('mauvais123');

    // 3. Cliquer sur le bouton "Login"
    await page.locator('[data-qa="login-button"]').click();

    // 4. Vérifier que le message d'erreur s'affiche
    await expect(
        page.getByText('Your email or password is incorrect!')
    ).toBeVisible();
});