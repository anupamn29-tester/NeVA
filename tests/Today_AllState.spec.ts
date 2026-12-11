import { expect, test } from '@playwright/test';

test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
});

test.beforeEach(async ({ page }) => {
    await page.goto('https://neva.gov.in/',{ waitUntil: 'load', timeout: 150000 });
});

test('Delhi LA Verification', async ({ page }) => {
    test.setTimeout(90000);

    await page.locator('#loader-wrapper').waitFor({ state: 'hidden' });

    const stateLink = page.getByRole('link', {
        name: /^Delhi Assembly/
    });
    await expect(stateLink).toBeVisible();
    await stateLink.click();

    await expect(
        page.getByText('Delhi Legislative Assembly', { exact: true })
    ).toBeVisible({ timeout: 30000 });

    const englishLink = page.getByRole('link', { name: 'English', exact: true });
    await expect(englishLink).toBeVisible();
    await englishLink.click();

    const navbar = page.locator('#collapsibleNavbar');
    const homeLink = navbar.getByRole('link', { name: 'Home', exact: true });
    const todayLink = navbar.getByRole('link', { name: 'Today', exact: true });

    await expect(homeLink).toBeVisible();
    await homeLink.click();

    await expect(todayLink).toBeVisible();
    await todayLink.click();

    const birthdayFilter = page
        .locator('div.left-filter')
        .getByRole('link', { name: 'Birthday', exact: true });
    await expect(birthdayFilter).toBeVisible({ timeout: 90000 });
    await birthdayFilter.click({timeout: 100000, noWaitAfter: true });

    await page.waitForLoadState('load', { timeout: 30000 });

    const birthdayHeading = page.getByRole('heading', {
        name: 'Birthday',
        exact: true
    });
    const fallbackHeading = page.locator('strong[id*="heading"]');

    await expect
        .poll(
            async () =>
                (await birthdayHeading.isVisible()) ||
                (await fallbackHeading.isVisible()),
            { timeout: 30000 }
        )
        .toBe(true);

    const noMembersHeading = page.getByRole('heading', {
        name: /No Members have Birthday Today/i
    });
    const memberLink = page.locator('a[href*="Member"]').first();

    await expect
        .poll(
            async () =>
                (await noMembersHeading.isVisible()) ||
                (await memberLink.isVisible()),
            { timeout: 30000 }
        )
        .toBe(true);

    if (await noMembersHeading.isVisible()) {
        await expect(memberLink).toHaveCount(0);
        return;
    }

    await expect(memberLink).toBeVisible();
    const birthdayUrl = page.url();

    await Promise.all([
        page.waitForURL(url => url.href !== birthdayUrl, { timeout: 30000 }),
        memberLink.click()
    ]);

    await page.goto(birthdayUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });

    const LOBpage = page.getByRole('link', { name: 'List of Business', exact: true });
    await expect(LOBpage).toBeVisible();
    await LOBpage.click();

    const LOBHeading = page.getByRole('heading', {
        name: 'List of Business',
        exact: true
    });
    await expect(LOBHeading).toBeVisible();
    
    const Business_list = page.getByRole('heading', {
        name: /No Records Founds./i
    });

    if( await Business_list.isVisible()) {
        await expect(Business_list).toHaveText(/No Records Founds./i);
    }else {

        await page.waitForSelector('#DataTables_Table_0', { state: 'visible', timeout: 30000 });

        const headers = await page.locator('#DataTables_Table_0 thead th').allTextContents();

        await page.waitForSelector('#DataTables_Table_0 tbody tr', { state: 'visible', timeout: 30000 });

        const rows = page.locator('#DataTables_Table_0 tbody tr');

        const tableData = [];

        for (let i = 0; i < await rows.count(); i++) {

        const cells = await rows.nth(i).locator('td').allTextContents();

        const rowObject: Record<string, string> = {};

        for (let j = 0; j < headers.length; j++) {
            rowObject[headers[j].trim()] = cells[j]?.trim() || '';
        }

        tableData.push(rowObject);
    }

        console.log(JSON.stringify(tableData, null, 2));
    }


    const starredQuestion = page.locator('.sidebar').getByRole('link', {
    name: 'Starred Question',
    exact: true
    });

    await starredQuestion.click();

    const heading = page.locator('#heading');
    await expect(heading).toHaveText('Starred Question');

    const Starred_Question_list = page.getByRole('heading', {
        name: /No Records Founds./i
    });

    if( await Starred_Question_list.isVisible()) {
        await expect(Starred_Question_list).toHaveText(/No Records Founds./i);
    }else {
         await page.waitForSelector('#DataTables_Table_0', { state: 'visible', timeout: 30000 });

        const headers = await page.locator('#DataTables_Table_0 thead th').allTextContents();

        await page.waitForSelector('#DataTables_Table_0 tbody tr', { state: 'visible', timeout: 30000 });

        const rows = page.locator('#DataTables_Table_0 tbody tr');

        const tableData = [];

        for (let i = 0; i < await rows.count(); i++) {

        const cells = await rows.nth(i).locator('td').allTextContents();

        const rowObject: Record<string, string> = {};

        for (let j = 0; j < headers.length; j++) {
            rowObject[headers[j].trim()] = cells[j]?.trim() || '';
        }

        tableData.push(rowObject);
    }

        console.log(JSON.stringify(tableData, null, 2));
    }

    











});