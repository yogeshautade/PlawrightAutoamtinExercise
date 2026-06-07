const {test,expect} =require ('@playwright/test');
const {LoginPage}=require('../pageobjects/LoginPage');

test("login with valid creadentials",async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").type("yogeshautade2000@gmail.com");
    await page.locator("#userPassword").type("Yogesh@123");
    await page.locator("#login").click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles=  await page.locator(".card-body b").allTextContents();
    console.log(titles);
    await page.pause();
})