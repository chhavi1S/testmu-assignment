const { test } = require('@playwright/test');

test('Search iPhone, add to cart, print price', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  await page.fill('#twotabsearchtextbox', 'iPhone');
  await page.keyboard.press('Enter');

  await page.waitForSelector('.s-main-slot');

  const product = page.locator('.s-main-slot .s-result-item:has(.a-price-whole)').first();

  const price = await product.locator('.a-price-whole').first().innerText();
  console.log('iPhone Price:', price);

  await product.click();

  // wait a bit for page
  await page.waitForTimeout(4000);

  const btn = page.locator('input[name="submit.add-to-cart"], #add-to-cart-button').first();

  if (await btn.count() > 0) {
    try {
      await btn.click({ timeout: 5000 });
      console.log('Add to Cart clicked (iPhone)');
    } catch {
      console.log('Add to Cart attempt failed (iPhone)');
    }
  } else {
    console.log('Add to Cart button not found (iPhone)');
  }
});