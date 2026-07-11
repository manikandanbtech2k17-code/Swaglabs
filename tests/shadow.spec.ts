 import{test,expect, Frame} from '@playwright/test'
/* test("shadow", async({page})=>

    //ShadowDom
{
    await page.goto("https://selectorshub.com/xpath%20practice%20page");
    await page.getByPlaceholder("enter name", {exact:true}).scrollIntoViewIfNeeded();//get by method
    await page.getByPlaceholder("enter name",{exact:true}).fill("Mani");//css id
    await page.locator("#pizza").fill("Macrooni");//css id
    await page.getByPlaceholder('[placeholder="Does DevTools ctl+f gives always the right count of xpath match?"').fill("Play")//closed
await page.waitForTimeout(3000);
});


//FrameLocator

test("Frame", async({page})=>{


const framesinpage : Frame[] = await page.frames();



 await page.goto("https://letcode.in/frame");
 await page.frameLocator("#firstFr").locator('[name="fname"]').fill("Mani");
 await page.frameLocator("#firstFr").locator('[name="lname"]').fill("Kandan"); 

await page.waitForTimeout(3000);

});

test('Get all frames', async ({ page }) => {

  await page.goto('https://letcode.in/frame');

  const frames = page.frames();

  console.log("Total Frames:", frames.length);

  for (const frame of frames) {
    console.log("Frame Name:", frame.name());
    console.log("Frame URL:", frame.url());
  }
}); */

//dropdown

test('dropdown', async({page})=>{

await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_6o3s351fev_e&adgrpid=150668181581&hvpone=&hvptwo=&hvadid=815461296194&hvpos=&hvnetw=g&hvrand=16454627572899998197&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9186319&hvtargid=kwd-300061672064&hydadcr=5621_2502646&gad_source=1");
await page.locator("#twotabsearchtextbox").pressSequentially('iphone');
//await page.locator("//h2/span").first().click();
await page.locator('[role="rowgroup"][role="row"]').first().waitFor();
const dropdown = await page.locator('[role="rowgroup"][role="row"]').allTextContents();
console.log(dropdown);
for (let data of dropdown){
if(data=="iphone 17 pro max 256+gb"){
await page.getByLabel("iphone 17 pro max 256+gb").click();
await page.waitForTimeout(3000);
break;

}

}
});