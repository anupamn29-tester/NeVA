import { test, expect } from '@playwright/test'
import fs from 'fs';

test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
})

test.beforeEach(async ({ page }) => {
    test.setTimeout(180000);
    await page.goto('https://neva.gov.in/', { waitUntil: 'load', timeout: 200000 });
})

test('Rajasthan LA Verification ', async ({ page }) => {

    const filepath = './tests/List_of_Business.txt'
    const pdfFilepath = './tests/List_of_Business_PDF.txt'
    const introducedBillsFilepath = './tests/Introduced_Bills.txt'
    const passedBillsFilepath = './tests/Passed_Bills.txt'
    const noticeFilepath = './tests/Notice_txt.txt'
    const paperLaidFilepath = './tests/Paper_Laid.txt'
    if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
    }
    if (fs.existsSync(pdfFilepath)) {
        fs.unlinkSync(pdfFilepath);
    }
    if (fs.existsSync(introducedBillsFilepath)) {
        fs.unlinkSync(introducedBillsFilepath);
    }
    if (fs.existsSync(passedBillsFilepath)) {
        fs.unlinkSync(passedBillsFilepath);
    }
    if (fs.existsSync(noticeFilepath)) {
        fs.unlinkSync(noticeFilepath);
    }
    if (fs.existsSync(paperLaidFilepath)) {
        fs.unlinkSync(paperLaidFilepath);
    }

    await page.locator('#loader-wrapper').waitFor({ state: 'hidden' });

    const stateLink = page.getByRole('link', {
        name: /^Rajasthan Assembly/
    });

    await expect(stateLink).toBeVisible({ timeout: 5000 });
    await stateLink.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    await expect(
        page.getByText('Rajasthan Legislative Assembly', { exact: true })
    ).toBeVisible({ timeout: 30000 });

    const englishLink = page.getByRole('link', { name: 'English', exact: true });
    await expect(englishLink).toBeVisible({ timeout: 2000 });
    await englishLink.click({ timeout: 7000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    const navbar = page.locator('#collapsibleNavbar');
    const LOB_Business = navbar.getByRole('link', { name: 'Business', exact: true });

    await expect(LOB_Business).toBeVisible({ timeout: 5000 });
    await LOB_Business.click({ timeout: 2000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');


    //------------------List of Business------------------------------------------//

    const LOBpage = page.getByRole('link', { name: 'List of Business', exact: true });
    await expect(LOBpage).toBeVisible({ timeout: 2000 });
    await LOBpage.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    const LOBHeading = page.getByRole('heading', {
        name: 'List of Business',
        exact: true
    });
    await expect(LOBHeading).toBeVisible({ timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');

    //----Select House----// 

    const House_label = page.locator('.select2-selection__arrow')
    await expect(House_label.first()).toBeVisible({ timeout: 5000 })
    await House_label.first().click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const list_assembly = page.locator('[role="treeitem"]')
    //console.log(await list_assembly.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await list_assembly.count(); i++) {
        const list_count = list_assembly.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session----// 

    await expect(House_label.nth(1)).toBeVisible({ timeout: 5000 })
    await House_label.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const list_Session = page.locator('[role="treeitem"]')
    //console.log(await list_Session.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await list_Session.count(); i++) {
        const list_count = list_Session.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`-----------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session Date----//

    await expect(House_label.nth(2)).toBeVisible({ timeout: 5000 })
    await House_label.nth(2).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const list_Date = page.locator('[role="treeitem"]')
    //console.log(await list_Date.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await list_Date.count(); i++) {
        const list_count = list_Date.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (i === 1) {

            await list_count.click({ timeout: 7000, noWaitAfter: true });
            await page.waitForLoadState('domcontentloaded');

            await page.waitForSelector('#DataTables_Table_0', { state: 'visible', timeout: 30000 });

            const headers = await page.locator('#DataTables_Table_0 thead th').allTextContents();

            await page.waitForSelector('#DataTables_Table_0 tbody tr', { state: 'visible', timeout: 30000 });

            const rows = page.locator('#DataTables_Table_0 tbody tr');

            const next = page.locator('[aria-label="Next"]');

            const tableData = [];

            let ispresent = true

            while (ispresent) {
                for (let i = 0; i < await rows.count(); i++) {

                    const cells = await rows.nth(i).locator('td').allTextContents();

                    const rowObject: Record<string, string> = {};

                    for (let j = 0; j < headers.length; j++) {
                        rowObject[headers[j].trim()] = cells[j]?.trim() || '';
                    }

                    tableData.push(rowObject);
                }
                if (await next.isVisible() && await next.isEnabled()) {
                    await next.click()
                    await page.waitForTimeout(5000)
                } else {
                    console.log("End Page")
                    ispresent = false
                }
            }


            console.log(JSON.stringify(tableData, null, 2));
            fs.appendFileSync(filepath, `${JSON.stringify(tableData, null, 2)}\n`)
            break;

        }
        else {
            console.log(' ');
        }
    }

    await page.waitForLoadState('domcontentloaded');


    //------------------List of Business PDF------------------------------------------//

    const LOB_PDF = page.getByRole('link', { name: 'LOB PDF', exact: true });
    await expect(LOB_PDF).toBeVisible({ timeout: 2000 });
    await LOB_PDF.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    const LOB_PDFHeading = page.getByRole('heading', {
        name: 'LOB PDF',
        exact: true
    });
    await expect(LOB_PDFHeading).toBeVisible({ timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');

    //----Select House----// 

    const House_label_PDF = page.locator('.select2-selection__arrow')
    await expect(House_label_PDF.first()).toBeVisible({ timeout: 5000 })
    await House_label_PDF.first().click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const list_assembly_PDF = page.locator('[role="treeitem"]')
    //console.log(await list_assembly.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await list_assembly_PDF.count(); i++) {
        const list_count = list_assembly_PDF.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session----// 

    await expect(House_label_PDF.nth(1)).toBeVisible({ timeout: 5000 })
    await House_label_PDF.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const list_Session_PDF = page.locator('[role="treeitem"]')
    //console.log(await list_Session.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await list_Session_PDF.count(); i++) {
        const list_count = list_Session_PDF.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (i === 1) {
            console.log(`-----------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(2000)
            const table = page.locator('#tblDataList');

            // Get Headers
            const headers = await table.locator('thead th').allTextContents();
            // Get Rows
            const rows = table.locator('tbody tr');
            const tableData = [];

            for (let i = 0; i < await rows.count(); i++) {

                const cells = rows.nth(i).locator('td');
                const srNo = await cells.nth(0).innerText({ timeout: 5000 });
                const sessionDate = await cells.nth(1).innerText({ timeout: 5000 });
                const pdfLinks = await cells.nth(2).locator('a').allTextContents();
                const rowObject = {
                    'Sr No': srNo.trim(),
                    'Session Date': sessionDate.trim(),
                    'Title': pdfLinks.map(text => text.trim())
                };

                tableData.push(rowObject);
            }
            console.log(JSON.stringify(tableData, null, 2));
            fs.appendFileSync(pdfFilepath, `${JSON.stringify(tableData, null, 2)}\n`)
            break;
        }
        else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');


    //------------------Introduced Bills------------------------------------------//

    const Government_Bills = page.locator('.sidebar').locator('li[class="parent active visited"]').getByRole('link', {
        name: 'Government Bills',
        exact: true
    });
    if (await Government_Bills.isVisible()) {
        await Government_Bills.click({ timeout: 2000, noWaitAfter: true })
        await page.waitForLoadState('domcontentloaded');
    } else {
        const Intro = page.locator('div[class="scroll-links"]').getByRole('link', {
            name: 'Introduced',
            exact: true
        });
        await Intro.click({ timeout: 5000, noWaitAfter: true });
        await page.waitForLoadState('domcontentloaded');
    }

    const Introduced = page.locator('#heading');
    await expect(Introduced).toHaveText(/Introduced/i);

    //----Select House----// 

    const Introduced_label = page.locator('.select2-selection__arrow')
    await expect(Introduced_label.first()).toBeVisible({ timeout: 5000 })
    await Introduced_label.first().click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const Introduced_assembly = page.locator('[role="treeitem"]')
    //console.log(await list_assembly.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Introduced_assembly.count(); i++) {
        const list_count = Introduced_assembly.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session----// 

    await expect(Introduced_label.nth(1)).toBeVisible({ timeout: 5000 })
    await Introduced_label.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const Introduced_Session = page.locator('[role="treeitem"]')
    //console.log(await list_Session.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Introduced_Session.count(); i++) {
        const list_count = Introduced_Session.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`-----------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session Date----//

    await expect(Introduced_label.nth(2)).toBeVisible({ timeout: 5000 })
    await Introduced_label.nth(2).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const Introduced_Date = page.locator('[role="treeitem"]')
    //console.log(await list_Date.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Introduced_Date.count(); i++) {
        const list_count = Introduced_Date.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (i === 1) {

            await list_count.click({ timeout: 7000, noWaitAfter: true });
            await page.waitForLoadState('domcontentloaded');

            await page.waitForTimeout(3000);
            const Introduced_list = page.getByRole('heading', {
                name: 'No Records Founds.',
                exact: true
            });

            if (await Introduced_list.isVisible()) {
                await expect(Introduced_list).toHaveText('No Records Founds.');
            }
            else {

                const table = page.locator('#tblDataList');

                // Get Table Headers
                const headers = await table.locator('thead th').allTextContents();
                // Get Table Rows
                const rows = table.locator('tbody tr');
                const tableData = [];

                for (let i = 0; i < await rows.count(); i++) {
                    const cells = rows.nth(i).locator('td');
                    const rowObject = {
                        'Sr No': (await cells.nth(0).innerText()).trim(),
                        'Bill Number': (await cells.nth(1).innerText()).trim(),
                        'Title': (await cells.nth(2).innerText()).trim(),
                        'Bill Name': (await cells.nth(3).innerText()).trim(),
                        'Bill Introduced/Passed Date': (await cells.nth(4).innerText()).trim(),
                        'Attachment File': await cells.nth(5).locator('a').getAttribute('href')
                    };
                    tableData.push(rowObject);
                }
                console.log(JSON.stringify(tableData, null, 2));
                fs.appendFileSync(introducedBillsFilepath, `${JSON.stringify(tableData, null, 2)}\n`)
                break;
            }
        }
        else {
            console.log(' ');
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //------------------Passed Bills------------------------------------------//

    const Passed_Bill = page.locator('div[class="scroll-links"]').getByRole('link', {
        name: 'Passed',
        exact: true
    });
    await Passed_Bill.click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');


    const Passed = page.locator('#heading');
    await expect(Passed).toHaveText(/Passed/i);

    //----Select House----// 

    const Passed_label = page.locator('.select2-selection__arrow')
    await expect(Passed_label.first()).toBeVisible({ timeout: 10000 })
    await Passed_label.first().click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('networkidle');

    const Passed_assembly = page.locator('[role="treeitem"]')
    //console.log(await list_assembly.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Passed_assembly.count(); i++) {
        const list_count = Passed_assembly.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.first().click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session----// 

    await expect(Passed_label.nth(1)).toBeVisible({ timeout: 5000 })
    await Passed_label.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const Passed_Session = page.locator('[role="treeitem"]')
    //console.log(await list_Session.allInnerTexts())
    //await page.waitForTimeout(2000)
    for (let i = 0; i < await Passed_Session.count(); i++) {
        const list_count = Passed_Session.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`-----------------------------${list_text}------------------------`)
            await list_count.first().click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session Date----//

    await expect(Passed_label.nth(2)).toBeVisible({ timeout: 5000 })
    await Passed_label.nth(2).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const Passed_Date = page.locator('[role="treeitem"]')
    //console.log(await list_Date.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Passed_Date.count(); i++) {
        const list_count = Passed_Date.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (i === 1) {

            await list_count.click({ timeout: 7000, noWaitAfter: true });
            await page.waitForLoadState('domcontentloaded');

            await page.waitForTimeout(3000);
            const Introduced_list = page.getByRole('heading', {
                name: 'No Records Founds.',
                exact: true
            });

            if (await Introduced_list.isVisible()) {
                await expect(Introduced_list).toHaveText('No Records Founds.');
            }
            else {

                const table = page.locator('#tblDataList');

                // Get Table Headers
                const headers = await table.locator('thead th').allTextContents();
                // Get Table Rows
                const rows = table.locator('tbody tr');
                const tableData = [];

                for (let i = 0; i < await rows.count(); i++) {
                    const cells = rows.nth(i).locator('td');
                    const rowObject = {
                        'Sr No': (await cells.nth(0).innerText()).trim(),
                        'Bill Number': (await cells.nth(1).innerText()).trim(),
                        'Title': (await cells.nth(2).innerText()).trim(),
                        'Bill Name': (await cells.nth(3).innerText()).trim(),
                        'Bill Introduced/Passed Date': (await cells.nth(4).innerText()).trim(),
                        'Attachment File': await cells.nth(5).locator('a').getAttribute('href')
                    };
                    tableData.push(rowObject);
                }
                console.log(JSON.stringify(tableData, null, 2));
                fs.appendFileSync(passedBillsFilepath, `${JSON.stringify(tableData, null, 2)}\n`)
                break;
            }
        }
        else {
            console.log(' ');
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //------------------Notice------------------------------------------//

    const Noticepage = page.getByRole('link', { name: 'Notice', exact: true });
    await expect(Noticepage).toBeVisible({ timeout: 2000 });
    await Noticepage.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    const NoticeHeading = page.getByRole('heading', {
        name: 'Notice',
        exact: true
    });
    await expect(NoticeHeading).toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(15000);

    const Notice_list = page.getByRole('heading', {
        name: /No Records Founds./i
    });

    if (await Notice_list.isVisible()) {
        await expect(Notice_list).toHaveText('No Records Founds.');
    } else {

        const table = page.locator('#tblDataListAdv');
        const rows = table.locator('tbody tr');
        const next = page.locator('[aria-label="Next"]');
        const tableData = [];
        let ispresent = true

        while (ispresent) {

            for (let i = 0; i < await rows.count(); i++) {
                const cells = rows.nth(i).locator('td');
                const rowObject = {
                    'Sr No': (await cells.nth(0).innerText()).trim(),
                    'Notice Number': (await cells.nth(1).innerText()).trim(),
                    'House': (await cells.nth(2).innerText()).trim(),
                    'Subject': (await cells.nth(3).innerText()).trim(),
                    'Department': (await cells.nth(4).innerText()).trim(),
                    'Asked By': (await cells.nth(5).innerText()).trim(),
                    'Reply PDF': await cells.nth(6)
                        .locator('a.btn-pdf')
                        .getAttribute('href'),

                    'Reply View': await cells.nth(6)
                        .locator('a.badge')
                        .innerText({ timeout: 5000 }),

                    'Reply Regional': await cells.nth(7)
                        .locator('a.badge')
                        .innerText({ timeout: 5000 })

                };

                tableData.push(rowObject);
            }
            if (await next.isVisible() && await next.isEnabled()) {
                await next.click()
                await page.waitForTimeout(3000)
            } else {
                ispresent = false
            }
        }

        console.log(JSON.stringify(tableData, null, 2));
        fs.appendFileSync(noticeFilepath, `${JSON.stringify(tableData, null, 2)}\n`)
    }

    await page.waitForLoadState('domcontentloaded');

    //------------------Paper-Laid------------------------------------------//

    const Paper_Laid = page.getByRole('link', { name: 'Paper-Laid', exact: true });
    await expect(Paper_Laid).toBeVisible({ timeout: 5000 });
    await Paper_Laid.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    const Paper_LaidHeading = page.getByRole('heading', {
        name: 'Paper-Laid',
        exact: true
    });
    await expect(Paper_LaidHeading).toBeVisible({ timeout: 30000 });

    //----Select House----// 

    const Laid_label = page.locator('.select2-selection__arrow')
    await expect(Laid_label.first()).toBeVisible({ timeout: 5000 })
    await Laid_label.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const Laid_assembly = page.locator('[role="treeitem"]')
    for (let i = 0; i < await Laid_assembly.count(); i++) {
        const list_count = Laid_assembly.nth(1)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.nth(1).visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 7000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session----// 

    await expect(Laid_label.nth(1)).toBeVisible({ timeout: 5000 })
    await Laid_label.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    const Laid_Session = page.locator('[role="treeitem"]')
    //console.log(await list_Session.allInnerTexts())
    for (let i = 0; i < await Laid_Session.count(); i++) {
        const list_count = Laid_Session.nth(1)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.nth(1).visible()) {
            console.log(`-----------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 7000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }
    await page.waitForLoadState('domcontentloaded');

    //----Select Session Date----//

    await expect(Laid_label.nth(2)).toBeVisible({ timeout: 5000 })
    await Laid_label.nth(2).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('domcontentloaded');
    const Laid_Date = page.locator('[role="treeitem"]')
    for (let i = 0; i < await Laid_Date.count(); i++) {
        const list_count = Laid_Date.nth(i)
        const list_text = await list_count.innerText()
        if (i === 1) {

            await list_count.click({ timeout: 7000, noWaitAfter: true });
            await page.waitForLoadState('networkidle');
            const Paper_Laid_list = page.getByRole('heading', {
                name: 'No Records Founds',
                exact: true
            });
            await page.waitForTimeout(10000)
            if (await Paper_Laid_list.isVisible()) {
                await expect(Paper_Laid_list).toHaveText('No Records Founds');
            }
            else {


                const table = page.locator('#tblDataList');
                const rows = table.locator('tbody tr');

                const tableData = [];

                const rowCount = await rows.count();

                for (let i = 0; i < rowCount; i++) {

                    const cells = rows.nth(i).locator('td');

                    const rowObject = {
                        'Sr No': (await cells.nth(0).innerText({ timeout: 5000 })).trim(),

                        'Subject': (await cells.nth(1).innerText({ timeout: 5000 })).trim(),

                        'Attachment File': await cells.nth(2)
                            .locator('a.btn-pdf')
                            .getAttribute('href')
                    };

                    tableData.push(rowObject);
                }

                console.log(JSON.stringify(tableData, null, 2));
                fs.appendFileSync(paperLaidFilepath, `${JSON.stringify(tableData, null, 2)}\n`)

                break;
            }
        }
        else {
            console.log(' *************');
        }
    }



    //------------------Committee Reports------------------------------------------//

    const Committee_Reports = page.getByRole('link', { name: 'Committee Reports', exact: true });
    await expect(Committee_Reports).toBeVisible({ timeout: 5000 });
    await Committee_Reports.click({ timeout: 5000, noWaitAfter: true });
    await page.waitForLoadState('domcontentloaded');

    //----Select Year----// 

    const Year = page.locator('.select2-selection__arrow')
    await expect(Year.first()).toBeVisible({ timeout: 5000 })
    await Year.first().click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const Year_list = page.locator('[role="treeitem"]')
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Year_list.count(); i++) {
        const list_count = Year_list.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }

    //----Select Category----// 

    const Category = page.locator('.select2-selection__arrow')
    await expect(Category.first()).toBeVisible({ timeout: 5000 })
    await Category.nth(1).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const Category_list = page.locator('[role="treeitem"]')
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Category_list.count(); i++) {
        const list_count = Category_list.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })
        if (list_count.first().visible()) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }

    //----Select Committee Type----//

    const Committee_Type = page.locator('.select2-selection__arrow')
    await expect(Committee_Type.first()).toBeVisible({ timeout: 5000 })
    await Committee_Type.nth(2).click({ timeout: 5000, noWaitAfter: true })
    await page.waitForLoadState('domcontentloaded');

    const Type_Committee = page.locator('[role="treeitem"]')
    console.log(await Type_Committee.allInnerTexts())
    await page.waitForTimeout(2000)
    for (let i = 0; i < await Type_Committee.count(); i++) {
        const list_count = Type_Committee.nth(i)
        const list_text = await list_count.innerText({ timeout: 5000 })

        if (i === 1) {
            console.log(`------------------------${list_text}------------------------`)
            await list_count.click({ timeout: 5000, noWaitAfter: true })
            await page.waitForLoadState('domcontentloaded');
            break;
        } else {
            console.log(' ')
        }
    }






















})