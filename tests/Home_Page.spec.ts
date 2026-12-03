import { test, expect } from '@playwright/test';

test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
});

test('Home page should have correct title and content', async ({ page }) => {
    await page.goto('https://delta-qa.com/playground/');

    await expect(page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')
    const Featured= page.getByRole('link',{name:'New & Featured'})
    await expect(Featured).toBeVisible()
    if(await Featured.isVisible()){
        await Featured.click()
    }
    await expect(page.locator('#listing-title')).toContainText('Streetwear & Tracksuits');

    const search=page.getByPlaceholder('Search')
    await search.click()
    await search.fill("tracksuit")
    await search.press('Enter')

    await page.getByRole('link', { name: 'Delta Tech Fleece Tracksuit' }).click()
    
    
    const colors = await page.locator('#swatches input[type="radio"]')
    .evaluateAll(elements =>
        elements.map(element => element.getAttribute('aria-label'))
    );
    if (colors.includes('Midnight Indigo')) {
        await page.locator('#swatches input[type="radio"][aria-label="Midnight Indigo"]').check();
    } else {
        console.log('Color option "Midnight Indigo" not found.');
    }
});