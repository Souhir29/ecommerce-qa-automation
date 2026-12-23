import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, Then } = createBdd();

Given("je suis sur la page d'accueil", async ({ page }) => {
    await page.goto('https://automationexercise.com', {
        waitUntil: 'domcontentloaded',
    });
});

Then('le titre de la page contient {string}', async ({ page }, titre: string) => {
    await expect(page).toHaveTitle(new RegExp(titre));
});

Then('le lien {string} est visible', async ({ page }, nom: string) => {
    await expect(page.getByRole('link', { name: nom })).toBeVisible();
});