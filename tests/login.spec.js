// login using valid username and password
import {test,expect,request} from 'playwright/test'
import 'dotenv/config'
import userData from '../testdata/userData.json'

test('@smoke TC 01 - login to sauce labs using valid username and password', async ({page})=>{
   //implementation  
   // launch url 
   await page.goto(process.env.BaseUrl);
   // enter username
   await page.locator("//input[@id='user-name']").fill(process.env.user_name);
   // enter password 
   await page.locator("//input[@name='password']").fill(process.env.password);
   // click on login button
   await page.locator("//input[@type='submit']").click();
   await page.waitForTimeout(5000);

   // Pending Assertion 
   await  expect(page).toHaveURL(process.env.InventoryUrl);

})


test('@ regression TC 02 - Dropdown example', async ({page})=>{
//implementation  
   // launch url 
   await page.goto(process.env.BaseUrl);
   // enter username
   await page.locator("//input[@id='user-name']").fill(process.env.user_name);
   // enter password 
   await page.locator("//input[@name='password']").fill(process.env.password);
   // click on login button
   await page.locator("//input[@type='submit']").click();
   await page.waitForTimeout(5000);

   // Pending Assertion
   await  expect(page).toHaveURL(process.env.InventoryUrl);


   let dropDown=await page.locator("//select[@class='product_sort_container']")
   await dropDown.selectOption("za");
   await page.waitForTimeout(4000);
   await dropDown.selectOption("lohi");
   await page.waitForTimeout(5000);
   await dropDown.selectOption("hilo");
   await page.waitForTimeout(4000);

})

test('TC 03 - Assertion examples', async ({page})=>{
   //implementation  
   // launch url
   await page.goto("https://www.saucedemo.com/");
  
   // enter username
   await page.locator("//input[@id='user-name']").fill(userData.validUser.username);
   // enter password 
   await page.locator("//input[@name='password']").fill(userData.validUser.password);
   // click on login button
   await page.locator("//input[@type='submit']").click();
   await page.waitForTimeout(5000);

   await  expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   
   await expect(page.locator("//div[text()='Swag Labs']")).toBeVisible();

   await expect(page.locator("//span[text()='Products']")).toHaveText("Products");

})

test("TC 04 -Navigation methods in playwright", async ({page})=>{
   await page.goto("https://playwright.dev/");
   await page.locator("//a[text()='Get started']").click();

   await page.waitForTimeout(2000);
   await page.goBack();
   await page.waitForTimeout(2000);
   await page.goForward();
   await page.waitForTimeout(2000);
   await page.reload();
   await page.waitForTimeout(2000);
   await page.goBack();
   await page.waitForTimeout(2000);
   await page.goForward();
   await page.waitForTimeout(2000);

})

test("TC 05- keyboard events in playwright", async ({page})=>{
   await page.goto("https://www.saucedemo.com/");
   await page.locator("//input[@id='user-name']").fill("standard_user");
   //await page.pause();
   await page.keyboard.press("Tab");
   await page.locator("//input[@name='password']").fill("secret_sauce");

   
   await page.keyboard.press("Enter");
   await  expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   console.log("Login is successful using keyboard events in playwright")
})

test("TC 06- auto suggestive dropdown", async ({page})=>{

   await page.goto("https://www.wikipedia.org/");
   await page.locator("//input[@id='searchInput']").fill("Playwright");
   await page.waitForTimeout(3000)

   const suggestions=await page.locator("//div[@class='suggestions-dropdown']/a");
   const count = await suggestions.count();
   console.log("Total number of suggestions are "+ count);

   const expectedText="Playwright (software)End-to-end testing framework"

   for(let i=0;i<count;i++){
       const actualText=await suggestions.nth(i).textContent();
       console.log(actualText)

       if(actualText==expectedText){
         await suggestions.nth(i).click();
         break;
       }

   }

   await page.waitForTimeout(4000)

   await page.locator("//span[text()='Further reading']").click();
   
})

test("@visual testing TC 07 - Visual Testing in instagram", async ({page})=>{

   await page.goto("https://playwright.dev/");
   await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
   await page.waitForTimeout(5000)
   expect(await page.screenshot()).toMatchSnapshot("playwright.png")

})

test('TC 08 Browser context', async ({browser})=>{

   const context=await browser.newContext();
   const page=await context.newPage();

   await page.goto("https://www.saucedemo.com/");
   // enter username
   await page.locator("//input[@id='user-name']").fill("standard_user");
   // enter password 
   await page.locator("//input[@name='password']").fill("secret_sauce");
   // click on login button
   await page.locator("//input[@type='submit']").click();
   await page.waitForTimeout(5000);

   // Pending Assertion
   await  expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   

} )

test ('TC 09 -File upload example', async ({page})=>{

   await page.goto("https://the-internet.herokuapp.com/upload");
   await page.locator("//input[@id='file-upload']").setInputFiles("testdata/concepts.txt");
   await page.locator("//input[@id='file-submit']").click();
   await page.waitForTimeout(5000);

   await expect(page.locator("//h3")).toBeVisible();

})

test('TC 10 - Handling simple alert in playwright', async ({page})=>{

   await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   
   page.on('dialog', async dialog=>{
     await  dialog.accept();
    })

   await page.locator("//button[text()='Click for JS Alert']").click();


   
})


test('TC 11 - Handling confirm box ---dismiss in playwright', async ({page})=>{

   await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   

   page.on('dialog', async dialog=>{
     await  dialog.dismiss();
    })

   await page.locator("//button[text()='Click for JS Confirm']").click();


})


test('TC 12 -Handling prompt box using playwright ', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    

    page.on('dialog',async dialog=>{
         await dialog.accept("THis is my input");
    })

    await page.locator("//button[text()='Click for JS Prompt']").click();    

})

test('TC 13 - Handling tables in playwright', async ({page})=>{
   await page.goto("https://demoqa.com/webtables");
   await page.waitForTimeout(3000);
   let rows=await page.locator("//table/tbody/tr/td");

   console.log("total number of rows in a table is" + await rows.count());

   for(let i=0; i< await rows.count();i++){
      let rowtext=await rows.nth(i).textContent();
      console.log(rowtext)
   }

})

test('TC 14 - iframe', async ({page})=>{

    await page.goto("https://www.w3schools.com/html/html_iframe.asp");
    const iframe=page.frameLocator("//iframe[@title='W3Schools HTML Tutorial']");
    await iframe.locator("//span[text()='Sign In']").click();
    await page.waitForTimeout(3000)


})


test('TC 15 - Handling basic auth ', async ({browser})=>{

   const context=await browser.newContext({
      httpCredentials:{
         username:'admin',
         password:'admin'
      }
   });
   const page=await context.newPage();
   await page.goto("https://the-internet.herokuapp.com/basic_auth");
   await page.waitForTimeout(3000)

})

test('TC 16 - Move hover ', async ({page})=>{
   await page.goto("https://paytm.com/");
   await page.locator("//li[text()='Paytm for Business']").hover();
   await page.waitForTimeout(4000);
} )

test('TC 17 - Handling vertical scroll down in playwright' , async ({page})=>{
    
   await page.goto("https://www.saucedemo.com/");
   // enter username
   await page.locator("//input[@id='user-name']").fill("standard_user");
   // enter password 
   await page.locator("//input[@name='password']").fill("secret_sauce");
   // click on login button
   await page.locator("//input[@type='submit']").click();
   await page.waitForTimeout(5000);

   // Pending Assertion
   await  expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

   await page.evaluate(()=>window.scrollBy(0,600));
   await page.waitForTimeout(4000);
   await page.evaluate(()=>window.scrollBy(0,-500));
   await page.waitForTimeout(4000);




})

test('TC 18 - Horizontal scroll ',async ({page})=>{
   await page.goto("data:text/html,<html><body style='margin:0'><div style='width:2000px;height:200px;background:linear-gradient(to right, red, blue);'></div></body></html>")
   await page.evaluate(()=>window.scrollBy(500,0));
   await page.waitForTimeout(4000);
   await page.evaluate(()=>window.scrollBy(-500,0));
   await page.waitForTimeout(4000);
})

test('TC 19 - Handling multiple windows in playwright', async ({browser})=>{
   const context=await browser.newContext();
   const page=await context.newPage();
   
   await page.goto("https://paytm.com/");
   await page.locator("//li[text()='Paytm for Business']").hover();
   //await page.locator("//a[text()='Insurance']").click();


   const [insuranceTab]=await Promise.all([
      context.waitForEvent('page'),
      await page.locator("//a[text()='Insurance']").click()
   ]);


   await insuranceTab.locator("//div[@class='loginBtn']").click();
   await insuranceTab.waitForTimeout(3000);
   

   await page.locator("//span[@title='Sign In']").click();
   

})


test('TC 20 - Using css instead of xpath in playwright', async ({page})=>{
   await page.goto("https://www.saucedemo.com/");
   await page.locator("#user-name").fill("standard_user");
   await page.locator("[name='password']").fill("secret_sauce");
   await page.locator(".submit-button").click();

})

test.only("TC 21 - inbuilt playwright locator", async ({page})=>{
     await page.goto("https://www.saucedemo.com/");
     
     await expect(page.getByText('Swag Labs',{ exact: true })).toBeVisible();
     await page.getByPlaceholder("Username").fill("standard_user")
     await page.waitForTimeout(4000)
     // getByLabel //await page.getByLabel('Password').fill('secret');
     await page.getByPlaceholder("Password").fill("secret_sauce");

     // to click login button - locate by test id

   //await page.getByTestId("login-button").click();
   await page.getByRole('button',{name:'Login'}).click();

   await page.getByAltText("Sauce Labs Backpack").click();
   await page.waitForTimeout(4000)

   console.log("Login is successful using inbuilt playwright locators")
 

})

test.only("TC 22 - using test id", async ({page})=>{
   await page.goto(process.env.BaseUrl);
   await page.getByTestId("username").fill(userData.validUser.username);
   await page.getByTestId("password").fill(userData.validUser.password);
   await page.getByTestId("login-button").click();

   console.log("Login is successful using test id in playwright")
});

test("TC 23 - api testing using playwright get request", async ({page})=>{
  
   const apicontext=await request.newContext();
   const response=await apicontext.get("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41")
   console.log(response.status());
   console.log(response.statusText()); 

})


test("TC 24 - api testing using playwright post request", async ({request})=>{

   const requestPayload={
      "name": "sandeep",
      "job": "leader"
   }

   const response=await request.post('https://reqres.in/api/users',{data:requestPayload,headers:{'Accept':'application/json',}})
   console.log(response.status());
   const responseBody=await response.json();
   console.log(responseBody)
   
}


)
