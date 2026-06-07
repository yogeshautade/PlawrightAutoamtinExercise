const { chromium, request } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', { data: { userEmail: 'yogeshautade2000@gmail.com', userPassword: 'Yogesh@123' } });
  const token = (await loginResponse.json()).token;
  await page.addInitScript(value => window.localStorage.setItem('token', value), token);
  await page.goto('https://rahulshettyacademy.com/client');
  await page.waitForLoadState('networkidle');
  const cards = page.locator('.card-body');
  console.log('cards count', await cards.count());
  for (let i = 0; i < await cards.count(); i++) {
    const title = await cards.nth(i).locator('b').textContent();
    const addToCartButton = await cards.nth(i).locator('button', { hasText: 'Add To Cart' }).textContent();
    const viewButton = await cards.nth(i).locator('button', { hasText: 'View' }).textContent();
    console.log(i, JSON.stringify(title), JSON.stringify(addToCartButton), JSON.stringify(viewButton));
  }
  const productName = 'ZARA COAT 3';
  const productCard = page.locator('.card-body', { hasText: productName });
  console.log('productCard count', await productCard.count());
  await productCard.locator("button:has-text('Add To Cart')").click();
  await page.locator("[routerlink*='cart']").click();
  await page.waitForLoadState('networkidle');
  console.log('cart text', await page.locator('body').textContent());
  const cartSections = page.locator('.cartSection');
  console.log('cartSection count', await cartSections.count());
  for (let i = 0; i < await cartSections.count(); i++) {
    console.log('section', i, await cartSections.nth(i).evaluate(e => e.outerHTML));
  }
  const productNode = page.locator('text=ZARA COAT 3').first();
  console.log('product locator count', await productNode.count());
  if (await productNode.count() > 0) {
    console.log('product outerHTML', await productNode.evaluate(node => node.parentElement.outerHTML));
  }
  await browser.close();
})();
