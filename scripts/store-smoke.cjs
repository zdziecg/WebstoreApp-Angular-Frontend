const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

async function run() {
  const browser = await chromium.launch({executablePath: process.env.CHROME_BIN, headless: true});
  const page = await browser.newPage();
  const errors = [];
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().includes('Failed to load resource') &&
        !message.text().includes('Permissions policy violation: unload')) {
      errors.push(message.text());
    }
  });
  const click = name => page.getByRole('button', {name, exact: true}).first().click();
  const text = value => page.getByText(value, {exact: true}).first().waitFor();
  try {
    await page.goto(process.env.STORE_UI || 'http://127.0.0.1:4211');
    await text('Soap');
    await click('Health');
    await text('Shampoo');
    await page.locator('.card-title').getByText('Tooth Brush').click();
    await page.locator('.card').filter({hasText: 'Tooth Brush'}).getByText('Details').click();
    await text('Units in stock:');
    await click('Add to cart');
    await click('Remove');
    await text('Cart is empty');
    await click('Continue');
    await page.locator('.card').filter({hasText: 'Tooth Brush'}).getByText('Add to cart').click();
    await page.getByRole('spinbutton').fill('2');
    await page.getByRole('spinbutton').press('Tab');
    await text('€69.00');
    console.log('PASS catalog, category, product, cart, quantity and totals');
    await click('Checkout');
    await page.fill('#username', 'Test');
    await page.fill('#password', 'wrong');
    await click('Login');
    await text('Invalid Credentials');
    await page.fill('#password', 'Test');
    await click('Login');
    await text('Review your order');
    console.log('PASS login failure, success and return to checkout');
    await page.route('**/orders', route => route.fulfill({status: 503}), {times: 1});
    await click('Confirm');
    await page.getByRole('alert').waitFor();
    await text('2 item(s) · €69.00');
    const saved = page.waitForResponse(r => r.url().endsWith('/orders') && r.request().method() === 'POST');
    await click('Confirm');
    const response = await saved;
    assert.equal(response.status(), 201);
    const order = await response.json();
    assert.equal(order.totalOrderPrice, 69);
    await text('Order #' + order.id);
    await text('Tooth Brush');
    await text('(empty)');
    await page.getByText('My orders', {exact: true}).click();
    await page.getByText('#' + order.id, {exact: true}).click();
    await text('Order #' + order.id);
    await page.reload();
    await text('Order #' + order.id);
    await page.getByText('Logout', {exact: true}).click();
    await text('Login');
    assert.equal((await page.request.get(new URL(page.url()).origin + '/basicauth',
      {headers: {'X-Requested-With': 'XMLHttpRequest'}})).status(), 401);
    assert.deepEqual(errors, []);
    console.log('PASS failed checkout retains cart, order saved, history, reload, logout');
  } catch (error) {
    console.error(page.url(), (await page.locator('body').innerText()).slice(0, 400), errors);
    throw error;
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
