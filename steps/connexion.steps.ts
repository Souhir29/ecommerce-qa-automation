import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

// À MODIFIER : ton compte créé à la main
const EMAIL = 'qa.demo.souhir2026@example.com';
const MOT_DE_PASSE = '123456789';

Given('je suis sur la page de connexion', async ({ page }) => {
    await page.goto('https://automationexercise.com/login', {
        waitUntil: 'domcontentloaded',
    });
});

When(
    "je saisis l'email {string} et le mot de passe {string}",
    async ({ page }, email: string, motDePasse: string) => {
        await page.locator('[data-qa="login-email"]').fill(email);
        await page.locator('[data-qa="login-password"]').fill(motDePasse);
    }
);

When('je saisis les identifiants de mon compte de test', async ({ page }) => {
    await page.locator('[data-qa="login-email"]').fill(EMAIL);
    await page.locator('[data-qa="login-password"]').fill(MOT_DE_PASSE);
});

When('je clique sur le bouton Login', async ({ page }) => {
    await page.locator('[data-qa="login-button"]').click();
});

Then('je vois le message d\'erreur {string}', async ({ page }, message: string) => {
    await expect(page.getByText(message)).toBeVisible();
});

Then('je suis connectée au site', async ({ page }) => {
    await expect(page.getByText('Logged in as')).toBeVisible();
});