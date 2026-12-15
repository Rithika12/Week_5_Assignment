import{test,expect} from '@playwright/test';
test('Uploading file in salesforce',async({page})=>{
    await page.goto('https://login.salesforce.com')
    await page.locator('//input[@class="slds-input"]').fill('rithikasivaks@gmail.com')
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('//input[@class="gid-input slds-input"]').fill('Salesforce@12')
    await page.locator('//button[text()="Log In"]').click()
    await page.pause();
    await page.locator('//div[@class="slds-icon-waffle"]').click()
    await page.locator('//button[@aria-label="View All Applications"]').click()
    await page.waitForLoadState('domcontentloaded');
    await page.locator('//input[@placeholder="Search apps or items..."]').fill('Accounts')
    await page.locator('p[lwc-20emgi50k8t]').click();
    await page.getByText('Accounts', { exact: true }).last().click();
    await page.locator('//div[@title="New"]').click()
    await page.locator('//input[@name="Name"]').fill('Rithika')
    await page.getByRole('combobox', { name: 'Rating' }).click();
    await page.getByRole('option', { name: 'Warm' }).click();
    await page.getByRole('combobox', {name: 'Type' }).click();
    await page.getByRole('option', { name: 'Prospect' }).click();
    await page.getByRole('combobox', {name: 'Industry' }).click();
    await page.getByRole('option', { name: 'Banking' }).click();
    await page.getByRole('combobox', {name: 'Ownership' }).click();
    await page.getByRole('option', { name: 'Public' }).click();
    await page.locator('//button[@name="SaveEdit"]').click()
    await expect(page.getByText('Test Banking Account').first()).toBeVisible();
    await page.getByText('Rithika',{exact:true}).click()
    let fileupload=page.locator('//div[@title="Upload Files"]')
    await fileupload.setInputFiles([
        'utils/Images/logo1.jpeg',
    ])

})