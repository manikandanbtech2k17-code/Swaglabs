import{test, chromium, expect} from "@playwright/test";
test("alerts", async({page})=>
{    /* await page.goto("https://sweetalert2.github.io/");
    await page.getByRole("button",{name:'Try me! Example: A basic message'}).click(); */
     await page.goto("https://letcode.in/alert");
   /* await page.waitForTimeout(3000); */
     page.on("dialog", async(alert)=>{
        console.log(alert.type());
        console.log(alert.message());
       await page.waitForTimeout(3000);
    if(alert.type()=="simple")
    {
       await alert.accept(); 
    }
    else if(alert.type()=="content")
    {
        await alert.dismiss();
    }
    else if (alert.type()=="Prompt")
    {
        await alert.accept("mani");
    }
    else  (alert.type()=="Modern")
    {
      await alert.dismiss();
    }
     });
      await page.getByRole('button', {name:'Simple Alert'}).click();
      await page.getByRole('button', {name:'Confirm Alert'}).click();
      
       await page.getByRole('button', {name:'Prompt Alert'}).click()
      await expect(page.locator('#prompt')).toContainText('mani');
    });



