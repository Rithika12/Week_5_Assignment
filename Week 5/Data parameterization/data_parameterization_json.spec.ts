import{test} from '@playwright/test'
import login from "../../../../utils/Data/readme.json"
test.describe.serial('running serial mode',()=>{

for(let value of login){
test('Create lead through dataparameterization using json file',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login')
    await page.locator('//input[@id="username"]').fill(value.UserName)
    await page.locator('//input[contains(@name,"PASS")]').fill(value.password)
    await page.locator('//input[@class="decorativeSubmit"]').click()
    await page.locator("//a[normalize-space()='CRM/SFA']").click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('link',{name:'Create Lead'}).click()
    await page.locator('#createLeadForm_companyName').fill(value.CompanyName);
    await page.locator('//input[@id="createLeadForm_firstName"]').fill(value.FirstName);
    await page.locator('#createLeadForm_lastName').fill(value.LastName);
        await page.locator('//select[@id="createLeadForm_dataSourceId"]').selectOption({label:value.Source});
        await page.locator('//select[@id="createLeadForm_marketingCampaignId"]').selectOption({label:value.MarketingCampaign})
        let dropdown=page.locator('//select[@id="createLeadForm_marketingCampaignId"]/option')
        let dropdowncount=await dropdown.count()
        console.log('Total count=',dropdowncount);
        for (let x = 0; x < dropdowncount; x++) {
        console.log(await dropdown.nth(x).innerText()); 
        }
        await page.locator('[id="createLeadForm_industryEnumId"]').selectOption({label:value.Industry});
        await page.locator('[id="createLeadForm_currencyUomId"]').selectOption({label:value.Currency});
        await page.locator('[id="createLeadForm_generalCountryGeoId"]').selectOption({label:value.Country});
        await page.locator('[id="createLeadForm_generalStateProvinceGeoId"]').selectOption({label:value.State});
        const state = page.locator('#createLeadForm_generalStateProvinceGeoId');
        console.log('State Count:', await state.locator('option').count());
        console.log('State Values:',await state.locator('option').allTextContents());

})
}
})