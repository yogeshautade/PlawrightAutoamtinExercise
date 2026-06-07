const {test,expect} =require ('@playwright/test');


test("login with valid creadentials",async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").type("yogeshautade2000@gmail.com");
    await page.locator("#userPassword").type("Yogesh@123");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    

})