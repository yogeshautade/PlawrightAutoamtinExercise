const {test,expect}=require('@playwright/test');
const {POManager}=require('../pageobjects/PoManager');
//Json -> String -> js object
const dataset=JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

for(const data of dataset){
test(`Client app login for ${data.productName}`,async ({browser})=>{
    
    const context=await browser.newContext();
    const page=await context.newPage();
    const poManager=new POManager(page);
    // const productName="ZARA COAT 3";
    // const username="yogeshautade2000@gmail.com";
    // const password="Yogesh@123";
    // const url="https://rahulshettyacademy.com/client/#/auth/login";
    // login page
    const loginPage=poManager.getLoginPage();
    const dashboardPage=poManager.getDashboardPage();
    const cartPage=poManager.getCartPage();
    const ordersReviewPage=poManager.getOrdersReviewPage();
    const ordersHistoryPage=poManager.getOrdersHistoryPage();
    await loginPage.goto(data.url);
    await loginPage.ValidLogin(data.username,data.password);
    
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.ClickCart();

    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.ClickCheckout();  
    
    
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
})
}




test.skip('Register new user',async ({browser,page})=>{
   await page.goto("https://rahulshettyacademy.com/client/#/auth/register");

   await page.locator("#firstName").fill("Yogesh");
   await page.locator("#lastName").fill("Autade");
   await page.locator("input[id='userEmail']").fill("yogeshautade2000@gmail.com");
   await page.locator("input[id='userMobile']").fill("7057043467");
   await page.locator("[class*='custom-select']").selectOption("Student");
   await page.locator("[value='Female']").click();
   await page.locator("[id='userPassword']").fill("Yogesh@123");
   await page.locator("[id='confirmPassword']").fill("Yogesh@123")
   await page.locator("[class='ng-untouched ng-pristine ng-invalid']").check();
   await page.locator("[value='Register']").click();
   const val=await page.locator("[class='login-wrapper-footer-text']").textContent();
   console.log(val);
   await expect(page.locator("[class='login-wrapper-footer-text']")).
   toContainText("Already have an account? ");
   await page.pause();
})
