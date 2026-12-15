import{test,expect}from '@playwright/test';
test('File uploading and downloading',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload')
    let fileupload=page.locator('//input[@id="file-upload"]')
    await fileupload.setInputFiles([
        'utils/Images/logo1.jpeg',
    ])
    await page.locator('[class="button"]').click()
    //file download
    await page.goto('https://the-internet.herokuapp.com/download')
    let filedownload=page.waitForEvent('download')
    await page.locator('a[href="download/IMG.JPG"]').click()
    const Download = await filedownload
    await Download.saveAs('utils/Data/test1.jpg')
    await Download.saveAs(`utils/Data/${Download.suggestedFilename()}`)
    expect(Download).toBeTruthy()

})