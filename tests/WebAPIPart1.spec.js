const {test,expect,request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils');
const loginPayload={userEmail: "yogeshautade2000@gmail.com", userPassword: "Yogesh@123"};
const orderPayload={orders:[{country:"cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let response;
test.beforeAll(async()=>{
    // login API call to get the token
    const apiContext= await request.newContext();
    const ApiUtils =new APIUtils(apiContext,loginPayload);
    response = await ApiUtils.createOrder(orderPayload);
    });

    test('Client App login', async ({page})=>{
        
       
        await page.addInitScript(value=>{
            window.localStorage.setItem('token', value);
        }   , response.token);   
    
     const email = loginPayload.userEmail;
     const productName = 'ZARA COAT 3';
     await page.goto("https://rahulshettyacademy.com/client");
 
  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor();
 const rows = await page.locator("tbody tr");


 for(let i =0; i<await rows.count(); ++i)
 {
    const rowOrderId =await rows.nth(i).locator("th").textContent();
    if (response.orderId.includes(rowOrderId))
    {
        await rows.nth(i).locator("button").first().click();
        break;
    }
 }
 const orderIdDetails =await page.locator(".col-text").textContent();
 await page.pause();
 expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
});
 

 




