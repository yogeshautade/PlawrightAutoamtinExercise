const {test,expect} = require('@playwright/test');
const { title } = require('node:process');

    test('Frist Playwright Test', async ({browser})=>
    {
        
        const context=await browser.newContext();
        const page=await context.newPage();

        const username=page.locator("#username");    // create a variable to store webelement
        const signbtn=page.locator("input#signInBtn"); 
        const cartTitles=page.locator("[class='card-title'] a");

        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
        await username.fill("yogesh autadde");
        await page.locator("[name='password']").fill("Learning@830$3mK2");
        await page.locator("input#terms").click();        // ✅ fixed
        await signbtn.click();

        const val= await page.locator("[style*='none;']").textContent();
        console.log("Error message:"+val);

        await expect(page.locator("[style*='none;']")).toContainText("Incorrect");  // error validation
        await username.fill("");             // clear text 
        await username.fill("rahulshettyacademy");  // re enter text
        await signbtn.click();     // click again to sign in
        
       // console.log(await cartTitles.first().textContent());
       // console.log(await cartTitles.nth(1).textContent());
        const titles=await cartTitles.allTextContents();
        console.log(titles);
    });

    test('page Playwright Test', async ({browser})=>
    {   
        
        const context=await browser.newContext();
        const page=await context.newPage();
        const username=page.locator("#username");    // create a variable to store webelement
        const signbtn=page.locator("input#signInBtn"); 
        const documentLink=page.locator("[href*='documents-request']");
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        await username.fill("yogesh autadde");
        await page.locator("[name='password']").fill("Learning@830$3mK2");

        await page.locator(".customradio [class='checkmark']").nth(1).click();
        await page.locator("[id='okayBtn']").click();
        //assertion
        console.log(await page.locator(".customradio [class='checkmark']").last().isChecked());
        await expect(page.locator(".customradio [class='checkmark']").last()).toBeChecked();

        const select=page.locator("//select[@class='form-control']");
        await select.selectOption("Teacher");

        await page.locator("#terms").check();
        await expect(page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
        expect( await page.locator("#terms").isChecked()).toBeFalsy();
        await expect(documentLink).toHaveAttribute("class","blinkingText");

        const [newPage]= await Promise.all([
            context.waitForEvent('page'),
            documentLink.click()
        ]);
        const text=await newPage.locator("p[class='im-para red']").textContent();
        console.log(text);
        const arrayText=text.split('@');
        const domain=arrayText[1].split(' ')[0];
        console.log(domain);
        //await page.pause();
        await username.fill(domain);
       //console.log("user:"+username.textContent());
       console.log("user :" + await username.inputValue());
        //await page.pause();
    });