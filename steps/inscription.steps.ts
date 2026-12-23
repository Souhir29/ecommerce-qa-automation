import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { When, Then } = createBdd();

When(
    "je commence l'inscription avec le nom {string} et un nouvel email",
    async ({ page }, nom: string) => {
        // Un email différent à chaque lancement (le site refuse un email déjà utilisé)
        const email = `souhir.test${Date.now()}@test.com`;
        await page.locator('[data-qa="signup-name"]').fill(nom);
        await page.locator('[data-qa="signup-email"]').fill(email);
        await page.locator('[data-qa="signup-button"]').click();
    }
);

When("je remplis le formulaire d'inscription", async ({ page }) => {
    await page.locator('#id_gender2').check();
    await page.locator('[data-qa="password"]').fill('MotDePasse123');
    await page.locator('[data-qa="days"]').selectOption('10');
    await page.locator('[data-qa="months"]').selectOption('May');
    await page.locator('[data-qa="years"]').selectOption('1998');
    await page.locator('[data-qa="first_name"]').fill('Souhir');
    await page.locator('[data-qa="last_name"]').fill('Test');
    await page.locator('[data-qa="address"]').fill('12 rue de test');
    await page.locator('[data-qa="country"]').selectOption('Canada');
    await page.locator('[data-qa="state"]').fill('Test');
    await page.locator('[data-qa="city"]').fill('Tunis');
    await page.locator('[data-qa="zipcode"]').fill('1000');
    await page.locator('[data-qa="mobile_number"]').fill('20123456');
});

When('je clique sur Create Account', async ({ page }) => {
    await page.locator('[data-qa="create-account"]').click();
});

When('je clique sur Continue', async ({ page }) => {
    await page.locator('[data-qa="continue-button"]').click();
});

Then('je vois le message {string}', async ({ page }, message: string) => {
    await expect(page.getByText(message)).toBeVisible();
});