import { test, expect } from '@playwright/test';

test('créer un nouveau compte', async ({ page }) => {
    test.setTimeout(90000);

    // Un email différent à chaque fois (le site refuse un email déjà utilisé)
    const email = `souhir.test${Date.now()}@test.com`;

    // 1. Ouvrir la page Signup / Login
    await page.goto('https://automationexercise.com/login', {
        waitUntil: 'domcontentloaded',
    });

    // 2. Première partie : nom + email, puis cliquer sur "Signup"
    await page.locator('[data-qa="signup-name"]').fill('Souhir Test');
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();

    // 3. Deuxième partie : le formulaire complet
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

    // 4. Cliquer sur "Create Account"
    await page.locator('[data-qa="create-account"]').click();

    // 5. Vérifier que le compte est créé
    await expect(page.getByText('Account Created!')).toBeVisible({ timeout: 15000 });

    // 6. Continuer et vérifier que je suis connectée
    await page.locator('[data-qa="continue-button"]').click();
    await expect(page.getByText('Logged in as')).toBeVisible();
});