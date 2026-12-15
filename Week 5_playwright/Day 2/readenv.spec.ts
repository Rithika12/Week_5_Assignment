import test from "@playwright/test";
import dotenv from "dotenv";


//process.env => node js object to read environment variables


//to read single env file
//dotenv.config({path:'Data/qa.env'})


//toggle between different env
//envFile => user defined variable to set environment in the terminal
let fileName = process.env.envFileName || "qa" ||"prod"
dotenv.config({path:`Data/${fileName}.env`})
//Here if i dont set environment using command $env:envFileName
//it's set as undefined in that scenario by default "qa" env should be taken


test('Learn to read env file',async({page})=>{  
    await page.goto(process.env.L_URL as string)
    await page.locator('//input[@id="username"]').fill(<string>process.env.L_UserName)
    await page.locator('//input[contains(@name,"PASS")]').fill(process.env.L_password as string)
    await page.locator('//input[@class="decorativeSubmit"]').click()
    await page.locator("//a[normalize-space()='CRM/SFA']").click()
    //console.log(process.env.userName);
    
})

