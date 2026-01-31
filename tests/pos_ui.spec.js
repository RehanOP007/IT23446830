import { test, expect } from '@playwright/test';

const site = 'https://www.swifttranslator.com/';
const inputFeildLocator = 'Input Your Singlish Text Here';
const outputFeildLocator = 'div.bg-slate-50';

test('Pos_UI_0001 - Real-time output update', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama kaeema kanna yanavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම කෑම කන්න යනවා');
})

test('Pos_UI_0002 - Clear input field', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mata bath oonee');
  await page.getByLabel('Clear').click();
  await page.waitForTimeout(2000);
  await expect(page.getByPlaceholder(inputFeildLocator)).toHaveText('');
})

test('Neg_UI_0001 - Output not updated after page reload', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('man pasal yanavaa');
  await page.goto(site);
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('man පසල් යනවා');
})

test('Neg_UI_0002 - Text overflow with small window', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya oya');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා ඔයා');
})
