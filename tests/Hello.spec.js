const {test} = require('@playwright/test')

test("Launch browser", async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    page.locator()
})