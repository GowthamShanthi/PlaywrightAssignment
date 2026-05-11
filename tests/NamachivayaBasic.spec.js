const {test,expect} = require('@playwright/test');



 




//test with browser context 

test('First Playwright test',async ({browser}) =>

{


    // Open Browser 

     const context =   await  browser.newContext();

     //Open Page 
 
      const page =   await context.newPage();

      //Goto a url in the page 
      await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
});


//test without browser context 

test.only('Second  Playwright test',async ({page}) =>

{


      //Goto a url in the page 
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

              console.log(await page.title()); 


  //Check partial word available in the title 
  await expect(page).toHaveTitle(/.*Rahul/);


  //FInd element and enter input 

  await page.locator('input#username').fill("rahulshettyacademy");
  await page.locator("[type='password']").fill("learning");
await page.locator("#signInBtn").click();

console.log  (await page.locator("[style*='block']").textContent());

//Partuial match 
expect ( page.locator("[style*='block']")).toContainText('Old password')


//full match 
await expect(page.locator("[style*='block']")).toHaveText( "Old password \"learning\" is no longer valid. Please use the new password \"Learning@830$3mK2\".");


  


  await page.waitForTimeout(5000); // waits 3 seconds

  


});



 


