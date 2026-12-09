class Neva {
    state:string;
    governor_name:string;
    Chief_Minister_name:string;
    Speaker_name:string;
    Deputy_Speaker_name:string;
    oppositionAll_name:string;
    Secretary_name:string;

    constructor(state:string,governor_name:string,Chief_Minister_name:string,Speaker_name:string,Deputy_Speaker_name:string,oppositionAll_name:string,Secretary_name:string){
        this.state=state;
        this.governor_name=governor_name;
        this.Chief_Minister_name=Chief_Minister_name;
        this.Speaker_name=Speaker_name;
        this.Deputy_Speaker_name=Deputy_Speaker_name;
        this.oppositionAll_name=oppositionAll_name;
        this.Secretary_name=Secretary_name;

    }
}
//let neva=new Neva('Bihar Assembly','Lt Gen Syed Ata Hasnain (Retd.) ','SAMRAT CHOUDHARY','Dr. Prem Kumar','Narendra Narayan Yadav','Tejashwi Prasad Yadav','Shri Sanjay Kumar Singh');
//let neva=new Neva('Delhi Assembly','Shri Taranjit Singh Sandhu','Rekha Gupta','Vijender Gupta','Mohan Singh Bisht','Atishi','Dr Yumnam Arun Kumar');
let neva=new Neva('Uttar Pradesh','Smt. Anandiben Patel','Yogi Adityanath','Satish Mahana',"",'Mata Prasad Pandey','Shri Pradeep Kumar Dubey');

import {test,expect} from '@playwright/test';

test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
});
test.beforeEach(async({page}, testInfo)=>{
    test.setTimeout(testInfo.timeout + 60000)
    try {
        await page.goto('https://neva.gov.in/', { waitUntil: 'commit', timeout: 15000 })
    } catch (error) {
        if (!(error instanceof Error) || error.name !== 'TimeoutError') {
            throw error
        }
        await expect(page.getByRole('link', { name: neva.state })).toBeVisible({ timeout: 15000 })
    }
})


test('National e-Vidhan Application - Digital Legislators Title Verification',async({page})=>{
    await expect(page).toHaveTitle('National e-Vidhan Application - Digital Legislators ', { timeout: 30000 })
})

test('Uttar Pradesh LA Verification',async({page})=>{
    await page.locator('#loader-wrapper').waitFor({ state: 'hidden' })
    const up=page.getByRole('link', { name: neva.state });
    await expect(up).toBeVisible()
    await up.click({ noWaitAfter: true })

    const head=page.getByText('Uttar Pradesh Legislative Assembly ',{exact:true})
    await expect(head).toBeVisible({ timeout: 30000 })
    
    const chooselang=page.getByRole('link',{name:'English'})
    await expect(chooselang).toBeVisible()
    if(await chooselang.isVisible()){
        await chooselang.click()
    }
    
    
    const governor = page.locator('a[href*="GovDetails"]')
    await expect(governor).toBeVisible({ timeout: 30000 })
    if(await governor.isVisible()){
        await governor.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.governor_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }

    //const governor = page.getByRole('link', { name: /Hon'ble Governor / })
    //await expect(governor).toBeVisible({ timeout: 30000 })
    // if(await governor.isVisible()){
    //     await governor.click({ noWaitAfter: true })
    //     await page.waitForLoadState('load', { timeout: 30000 })
    //     await page.getByAltText(neva.governor_name).click();
    //     await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    // }else{
    //     console.log('Governor link is not visible');
    // }

    const Chief_Minister = page.getByRole('link', { name: /Hon'ble Chief Minister/ })
    //await expect(Chief_Minister).toBeVisible({ timeout: 30000 })
    if(await Chief_Minister.isVisible()){
        await Chief_Minister.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.Chief_Minister_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }else{
        console.log('Chief Minister link is not visible');
    }

    const Speaker = page.getByRole('link', { name: /Hon'ble Speaker/ })
    //await expect(Speaker).toBeVisible({ timeout: 30000 })
    if(await Speaker.isVisible()){
        await Speaker.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.Speaker_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }else{
        console.log('Speaker link is not visible');
    }

    const Deputy = page.getByRole('link', { name: /Hon'ble Deputy Speaker/ })
    //await expect(Deputy).toBeVisible({ timeout: 30000 })
    if(await Deputy.isVisible()){
        await Deputy.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.Deputy_Speaker_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }else{
        console.log('Deputy Speaker link is not visible');
    }

    const oppositionAll = page.getByRole('link', { name: /Hon'ble Leader of Opposition/ })
    //await expect(oppositionAll).toBeVisible({ timeout: 30000 })
    if(await oppositionAll.isVisible()){
        await oppositionAll.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.oppositionAll_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }else{
        console.log('Leader of Opposition link is not visible');
    }

    const Secretary = page.locator('a[href*="SecDetails"]')
    await expect(Secretary).toBeVisible({ timeout: 30000 })
    //const Secretary = page.getByRole('link', { name: /Secretary/ })
    //await expect(Secretary).toBeVisible({ timeout: 30000 })
    if(await Secretary.isVisible()){
        await Secretary.click({ noWaitAfter: true })
        await page.waitForLoadState('load', { timeout: 30000 })
        await page.getByAltText(neva.Secretary_name).click();
        await page.goBack({ waitUntil: 'commit', timeout: 15000 });
    }else{
        console.log('Secretary link is not visible');
    }

})