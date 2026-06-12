import {test,expect} from '@playwright/test';

test.describe("Search product",()=>{

test("FlipCart search product with valid Keyword",async ({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.getByRole('button', { name: '✕' }).click();
    const searchBox = page.locator("//input[@placeholder='Search for products, brands and more']");
    await searchBox.click();
    await searchBox.fill("iPhone 14");
})
    
})