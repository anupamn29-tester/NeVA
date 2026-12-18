import {test,expect} from '@playwright/test'

test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
})

test.beforeEach(async({page})=>{
    test.setTimeout(90000);
    await page.goto('https://neva.gov.in/',{ waitUntil: 'load', timeout: 200000 });
})

test('Delhi LA Verification ',async({page})=>{
    await page.locator('#loader-wrapper').waitFor({ state: 'hidden' });

    const stateLink = page.getByRole('link', {
        name: 'Delhi Assembly',
        exact: true
    });

    await expect(stateLink).toBeVisible({timeout: 2000});
    await stateLink.click({timeout: 2000, noWaitAfter: true });

    await expect(
        page.getByText('Delhi Legislative Assembly', { exact: true })
    ).toBeVisible({ timeout: 30000 });

    const englishLink = page.getByRole('link', { name: 'English', exact: true });
    await expect(englishLink).toBeVisible({timeout: 2000});
    await englishLink.click({timeout: 5000, noWaitAfter: true });

    const navbar = page.locator('#collapsibleNavbar');
    const LOB_Business = navbar.getByRole('link', { name: 'Business', exact: true });

    await expect(LOB_Business).toBeVisible({timeout: 2000});
    await LOB_Business.click({timeout: 2000, noWaitAfter: true });

    const LOBpage = page.getByRole('link', { name: 'List of Business', exact: true });
    await expect(LOBpage).toBeVisible({timeout: 2000});
    await LOBpage.click({timeout: 5000, noWaitAfter: true });

    const LOBHeading = page.getByRole('heading', {
        name: 'List of Business',
        exact: true
    });
    await expect(LOBHeading).toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(3000);
    
})