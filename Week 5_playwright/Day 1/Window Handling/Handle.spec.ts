 import test, { Page } from "@playwright/test";

test('Handling multiple window',async({page,context})=>{
    await page.goto('https://leafground.com/window.xhtml')

    const [parentPage]= await Promise.all([context.waitForEvent('page'),
        page.getByText('Open',{exact:true} ).click()])
//[parent page] = parent page, ch1, ch2
        //await page.waitForTimeout(5000)

        const count = parentPage.context().pages() //Returns all open pages in the context.
        console.log(count.length);
        //variables used to store specific child windows
        let dashboard: Page | undefined
        let webtable : Page | undefined

        for (let i = 0; i < count.length; i++) {
          await page.waitForLoadState('domcontentloaded')

          const title = await count[i].title()
          console.log(title);
          //if title matches dashboard store that page object in dashboard variable
          if(title === 'Dashboard'){
            dashboard =count[i]
          }else if(title ==='Web Table'){
            webtable = count[i]
          }
            
        }

        await webtable?.getByPlaceholder('Search',{exact:true}).fill('Russia')

        await dashboard?.getByRole('textbox',{name:"E-mail Address"}).fill('admin@testleaf.com')

        await page.waitForTimeout(2000)
        
})