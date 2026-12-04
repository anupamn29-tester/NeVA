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

    const radio = page.locator('//*[@id="swatches"]//input[@type="radio"]');
    await radio.first().waitFor({ state: 'attached' });
    const values = await radio.evaluateAll(elements =>
    elements.map(element => (element as HTMLInputElement).value)
    );

    console.log(values);

    for (let i = 0; i < values.length; i++) {

    const value = await radio.nth(i).getAttribute('value');

    if (value === 'indigo') {
        await radio.nth(i).locator('xpath=..').locator('.swatch__image').click();
        console.log('Indigo clicked');
        await expect(radio.nth(i)).toBeChecked();
        break;
    }
}

    const sizecount = page.locator('//*[@id="sizes"]//input[@type="radio"]');
    console.log("Size count: " + await sizecount.count());
    const sizevalues = await sizecount.evaluateAll(elements =>
    elements.map(element => (element as HTMLInputElement).value)
    );

    console.log(sizevalues);
    for (let i = 0; i < sizevalues.length; i++) {
        if (sizevalues[i] === 'M') {
            await sizecount.nth(i).locator('xpath=..').locator('.size__input').click();
            console.log('Size M clicked');
            await expect(sizecount.nth(i)).toBeChecked();
            break;
        }
    }

    const Quantity=page.getByRole('button', { name: 'Increase quantity' })
    await Quantity.click()
    await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('2')

    const AddToCart=page.getByRole('button', { name: 'Add to cart' })
    await AddToCart.click()

    const cartlink=page.getByRole('link', { name: 'Cart, 2 items' })
    await expect(cartlink).toBeVisible()
    await cartlink.click()

    const Promo =page.getByLabel('Promo code')
    await Promo.fill("DEMO10")
    await page.getByRole('button', { name: 'Apply' }).click()

    const checkout=page.getByRole('link', { name: 'Proceed to checkout' })
    await expect(checkout).toBeVisible()
    await checkout.click()

    //demo@gooddeal.test
    //Demo1234

    const email=page.getByLabel('Email')
    await email.fill("demo@gooddeal.test")
    const name=page.getByLabel('Full name')
    await name.fill("Demo User")

    const address=page.getByRole('textbox', { name: 'Street address' });
    await address.fill("123 Demo Street")

    const City =page.getByRole('textbox', { name: 'City' })
    await City.fill("Demo City")
    const ZIP  =page.getByRole('textbox', { name: 'ZIP / Postal code' })
    await ZIP.fill("12345")

    const country= page.getByRole('button', { name: 'Choose a country' })
    await country.click()
    // const countryOption = page.getByRole('option', { name: 'United States' });
    // await countryOption.click();
    const countrys= page.locator('//*[@id="country-options"]//li[@role="option"]');
    const countryCount = await countrys.count();
    console.log("Country count: " + countryCount);
    const countryValues = await countrys.evaluateAll(elements =>
        elements.map(element => (element as HTMLElement).innerText.trim())
    );
    console.log(countryValues);
    for (let i = 0; i < countryCount; i++) {
        const countryValue = await countrys.nth(i).innerText();
        if (countryValue === 'United States') {
            await countrys.nth(i).click();
            console.log('United States clicked');
            break;
        }
    }
    const Delivery=page.getByRole('radio',{name:'express'})
    await Delivery.click()
    const gift = page.locator('#gift-wrap')
    await gift.check()

    const Gift =page.getByLabel('Gift message ')
    await Gift.fill('Gift message')

    const card =page.getByLabel('Name on card')
    await card.fill('Payment')

    const cardnumber =page.getByLabel('Card number')
    await cardnumber.fill('4242 4242 4242 4242')

    const Expiry  =page.getByLabel('Expiry date')
    await Expiry.fill('12/28')

    const Security  =page.getByLabel('Security code')
    await Security.fill('123')

    const Billing  =page.getByLabel('Billing address is the same as the shipping address')
    await Billing .check()

    const accept  =page.getByLabel('I accept the terms of sale')
    await accept .check()

    const place_order=page.getByRole('button',{name:'Place order'})
    await place_order.click()

    const Thank_you=page.getByRole('heading', { name: 'Thank you' });
    await expect(Thank_you).toBeVisible()

    await page.close()

});