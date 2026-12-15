import {test}from "@playwright/test";
import dotenv from "dotenv"
let filename=process.env.envFileName || "readme"
//.config({path:'Data/readme.env'})
dotenv.config({ path:`utils/Data/${filename}.env`});
test('Learning with env',async({page})=>{
    await page.goto(process.env.L_URL as string)
    await page.locator('input[class="slds-input"]').fill(<string>process.env.L_UserName)
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('input[class="gid-input slds-input"]').fill(process.env.L_password as string)
    await page.locator('button[class="slds-button slds-button--brand slds-button_stretch slds-m-bottom_x-small gid-button slds-m-top--small"]').click()

})