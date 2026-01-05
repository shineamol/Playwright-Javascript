import { test, expect, request } from '@playwright/test';
const url = 'https://rahulshettyacademy.com/api/ecom/auth/login';
const email = 'amolsangale@gmail.com';
const password = 'Amol@1234';
async function login(request) {
    // Using API request for login
    const response = await request.post(url, {
        data : {
        userEmail : email,
        userPassword : password
        }
    })
    if(!response.ok()) {
      throw new Error(`Login failed with status ${response.status()}`);
    }
    const receivedData = await response.json();
    const token = receivedData.token;
    return token;
}

test('Login with valid credentials via API ' , async ({page, request}) => {
  const token = await login(request);
  await page.addInitScript( tokenValue => {
    window.localStorage.setItem('token', tokenValue);
  }, token);
  page.goto('https://rahulshettyacademy.com/client/');
  await expect(page.getByRole('button', {name:' Sign Out '})).toBeVisible();
}); 

test('End to end test for place order', async ({page, request}) => {
  const token = await login(request);
  await page.addInitScript( tokenValue => {
    window.localStorage.setItem('token', tokenValue);
  }, token);
  page.goto('https://rahulshettyacademy.com/client/');
  await page.waitForLoadState('networkidle');
  const products = page.locator('.card-body');
  const numberOfProducts = await products. count();
  console.log('Number of products: ' + numberOfProducts);
  for(let i=0; i<numberOfProducts; i++) {
    const productName = await products.nth(i).locator('b').textContent();
    if(productName === 'ZARA COAT 3') {
      await products.nth(i).locator('button:has-text("Add To Cart")').click();
      break;
    }
  }
    await page.locator('button[routerlink="/dashboard/cart"]').click();
    await expect(page.locator('.cartSection h3')).toBeVisible();
    await page.locator('button:has-text("Checkout")').click();
    await page.locator('.ddl').nth(0).selectOption('11');
    await page.locator('.ddl').nth(1).selectOption('29');
    await page.locator('.small input').nth(0).fill('666');
    await page.locator('input[class*="input"]').nth(2).fill('Amol');
    await page.locator('input[name*="coupon"]').fill('rahulshettyacademy');
    await page.locator('input[placeholder*=Select]').pressSequentially('ind',{delay :1000});
    await page.locator('.ta-item').nth(1).click();
    await page.locator('.action__submit ').click();
    await expect(page.locator('text= Thankyou for the order. ')).toHaveText(" Thankyou for the order. ");
    await expect(page.locator('text=ZARA COAT 3')).toHaveText("ZARA COAT 3");
    const orderIdActual = await page.locator('.ng-star-inserted').nth(2).textContent();
    const orderId = orderIdActual.split('|').map(x => x.trim()).filter(Boolean)[0];
    await page.locator('label[routerlink="/dashboard/myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows=page.locator('tbody tr');
    const orderCount= await rows.count();
    let id=null;
    for(let i=0; i<orderCount; i++) {
       id = await rows.nth(i).locator('th').textContent();
      if(orderId.includes(id)) {
        await rows.nth(i).locator('td').locator('button[class*=btn-primary]').click();
        break;
      }
    }
   const mainId = await page.locator('.-main').textContent();
   expect(mainId).toBe(id);
});
