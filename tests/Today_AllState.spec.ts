import {test,expect} from '@playwright/test';
test.use({
    launchOptions: { args: ['--start-maximized'] },
    viewport: null
});
test.beforeEach(async({page})=>{
    await page.goto('https://neva.gov.in/')
})



test('Uttar Pradesh LA Verification',async({page})=>{
    await page.locator('#loader-wrapper').waitFor({ state: 'hidden' })
    const up=page.getByRole('link', { name: 'Uttar Pradesh' });
    await expect(up).toBeVisible()
    await up.click({ noWaitAfter: true })

    const head=page.getByText('Uttar Pradesh Legislative Assembly ',{exact:true})
    await expect(head).toBeVisible({ timeout: 30000 })
    
    const chooselang=page.getByRole('link',{name:'English'})
    await expect(chooselang).toBeVisible()
    if(await chooselang.isVisible()){
        await chooselang.click()
    }
  
    const list=page.locator('#collapsibleNavbar').getByRole('link')
    for(let i=0;i<await list.count();i++){
        const text=await list.nth(i).textContent({ timeout: 30000 })
        if(text==='Home'){
            await expect(list.nth(i)).toBeVisible()
            await list.nth(i).click({ noWaitAfter: true })
        }else{
            console.log(`Link ${text} is not clicked because it is not 'Home'`)
        }



    }
    
})