import{test,expect} from "@playwright/test";
import dotenv from "dotenv";
let filename=process.env.envFileName || "demo"
dotenv.config({ path:`utils/Data/${filename}.env`});
    test('Create lead through dataparameterization using env',async({page})=>{
        //using env
        await page.goto(process.env.L_URL as string)
        await page.locator('//input[@id="username"]').fill(<string>process.env.L_UserName)
        await page.locator('//input[contains(@name,"PASS")]').fill(process.env.L_password as string)
        await page.locator('//input[@class="decorativeSubmit"]').click()
        await page.locator("//a[normalize-space()='CRM/SFA']").click()
        await page.getByRole('link',{name:'Leads'}).click()
        await page.getByRole('link',{name:'Create Lead'}).click()
        await page.locator('#createLeadForm_companyName').fill(<string>process.env.L_CompanyName);
        await page.locator('//input[@id="createLeadForm_firstName"]').fill(<string>process.env.L_FirstName);
        await page.locator('#createLeadForm_lastName').fill(<string>process.env.L_LastName);
        await page.locator('//select[@id="createLeadForm_dataSourceId"]').selectOption({label:<string>process.env.L_Source});
        await page.locator('//select[@id="createLeadForm_marketingCampaignId"]').selectOption({label:<string>process.env.L_MarketingCampaign})
        let dropdown=page.locator('//select[@id="createLeadForm_marketingCampaignId"]/option')
        let dropdowncount=await dropdown.count()
        console.log('Total count=',dropdowncount);
        for (let x = 0; x < dropdowncount; x++) {
        console.log(await dropdown.nth(x).innerText()); 
        }
        await page.locator('[id="createLeadForm_industryEnumId"]').selectOption({label:<string>process.env.L_Industry});
        await page.locator('[id="createLeadForm_currencyUomId"]').selectOption({label:<string>process.env.L_Currency});
        await page.locator('[id="createLeadForm_generalCountryGeoId"]').selectOption({label:<string>process.env.L_Country});
        await page.locator('[id="createLeadForm_generalStateProvinceGeoId"]').selectOption({label:<string>process.env.L_State});
        const state = page.locator('#createLeadForm_generalStateProvinceGeoId');
        console.log('State Count:', await state.locator('option').count());
        console.log('State Values:',await state.locator('option').allTextContents());

})
