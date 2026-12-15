import test,{Page} from "@playwright/test";
test('Handling Window',async({page,context})=>{
    await page.goto('https://www.leafground.com/window.xhtml')
    const [childPage]=await Promise.all([context.waitForEvent('page'),
    page.getByText('Open',{exact:true} ).click()])
    await childPage.waitForLoadState('domcontentloaded')
    await childPage.getByText('E-mail Address',{exact:true}).fill('testleaf@example.com')
    await childPage.close()
    const [multiplePage]=await Promise.all([context.waitForEvent('page'),
    page.getByText('Open Multiple', { exact: true }).click()]);
    await page.waitForTimeout(2000)
    const count = context.pages()
    console.log(count.length)
});
