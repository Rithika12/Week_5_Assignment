import test, { expect } from "@playwright/test";
test('Uploading multiple file',async({page})=>{
    await page.goto('https://www.leafground.com/file.xhtml')
    let fileupload=page.locator('//input[@type="file" and @multiple]')
    await fileupload.setInputFiles([
        'utils/Images/logo1.jpeg',
        'utils/Images/logo2.png'
    ])
    const fileUploadAssertion = page.locator('.ui-fileupload-filename');
    console.log(fileUploadAssertion);
    await expect(fileUploadAssertion.nth(1)).toHaveText('logo1.jpeg');
    await expect(fileUploadAssertion.nth(2)).toHaveText('logo2.png');
})

    
