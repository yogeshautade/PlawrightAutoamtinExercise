const { test, expect } = require('@playwright/test')

test('Login user',async ({browser})=>{

   const context= await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://automationexercise.com/");
   console.log(await page.title());
   await expect(page).toHaveTitle("Automation Exercise");
   await page.locator("a[href='/login']").click();
   await expect(page.locator("h2:has-text('Login to your account')")).toBeVisible();
   await page.getByPlaceholder("name").fill("yogesh autadde");
   await page.locator("[data-qa='signup-email']").fill("yogeshautade2000@gmail.com");
   await page.locator("[data-qa='signup-button']").click();
   
   await expect(page.locator("h2:has-text('Enter Account Information')")).toBeVisible();
   await page.locator("//input[@name='title']").nth(0).check();
   await page.locator("#password").fill("Learning@830$3mK2");
   await page.locator("#days").selectOption("10");
   await page.locator("#months").selectOption("May");
   await page.locator("[id='years']").selectOption("2000");
   await page.locator("#newsletter").check();
   await page.locator("#optin").check();  
   await page.locator("#first_name").fill("yogesh");
   await page.locator("#last_name").fill("autadde");
   await page.locator("#company").fill("TCS");
   await page.locator("#address1").fill("Hinjawadi");
   await page.locator("#address2").fill("Pune");
   await page.locator("#country").selectOption("India");
   await page.locator("#state").fill("Maharashtra");
   await page.locator("#city").fill("Pune");
   await page.locator("#zipcode").fill("411057");
   await page.locator("#mobile_number").fill("9876543210");
   await page.locator("[data-qa='create-account']").click();
   await expect(page.locator("h2:has-text('Account Created!')")).toBeVisible();
   await page.locator("[data-qa='continue-button']").click();
   await expect(page.locator("a:has-text('Logged in as')")).toBeVisible();
   await page.locator("a[href='/delete_account']").click();
   await expect(page.locator("h2:has-text('Account Deleted!')")).toBeVisible();
   await page.locator("[data-qa='continue-button']").click();

   await page.pause();
})