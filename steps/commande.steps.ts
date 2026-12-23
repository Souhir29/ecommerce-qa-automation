import { createBdd } from 'playwright-bdd';

const { When } = createBdd();

When("j'ouvre la page des produits", async ({ page }) => {
    await page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
    });
});

When('je clique sur Proceed To Checkout', async ({ page }) => {
    await page.getByText('Proceed To Checkout').click();
});

When('j\'écris le commentaire {string}', async ({ page }, commentaire: string) => {
    await page.locator('textarea[name="message"]').fill(commentaire);
});

When('je clique sur Place Order', async ({ page }) => {
    await page.getByRole('link', { name: 'Place Order' }).click();
});

When('je saisis les informations de la carte de test', async ({ page }) => {
    await page.locator('[data-qa="name-on-card"]').fill('Souhir Test');
    await page.locator('[data-qa="card-number"]').fill('4111111111111111');
    await page.locator('[data-qa="cvc"]').fill('123');
    await page.locator('[data-qa="expiry-month"]').fill('12');
    await page.locator('[data-qa="expiry-year"]').fill('2030');
});

When('je clique sur Pay and Confirm Order', async ({ page }) => {
    await page.locator('[data-qa="pay-button"]').click();
});