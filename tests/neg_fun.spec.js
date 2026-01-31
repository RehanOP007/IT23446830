import { test, expect } from '@playwright/test';

const site = 'https://www.swifttranslator.com/';
const inputFeildLocator = 'Input Your Singlish Text Here';
const outputFeildLocator = 'div.bg-slate-50';

test('Neg_Fun_0001 - Handle slang / informal language', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('ela !! thanks machan');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('එල !! තැන්ක්ස් machan');
});

test('Neg_Fun_0002 - Incorrect spacing', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mamadhaengedharayanavaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම දැන් ගෙදර යනවා');
});

test('Neg_Fun_0003 - Overly long unformatted text', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mamamama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama mama');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText(`මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම 
                                                            මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම 
                                                            මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම මම 
                                                            මම මම මම මම මම මම මම මම මම මම මම මම මම`);
});

test('Neg_Fun_0004 - Invalid characters', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama!!! karanavaa??');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම කරනවා!!!');
});

test('Neg_Fun_0005 - Handle Typographical error', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mmaa gedhraa yannava');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම ගෙදර යනවා');
});

test('Neg_Fun_0006 - Handle extra letters', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama karanavaaaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම කරනවා');
});

test('Neg_Fun_0007 - Handle Extra Spaces in sentances', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('adha\t\tsikuradhaa');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('අදසිකුරදා');
});

test('Neg_Fun_0008 - Invalid punctuation sequence', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('mama!!! karanavaa??');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මම කරනවා!!!');
});

test('Neg_Fun_0009 - Handle Informal phrasing', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('ooyi hitapanko ooi');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('ඕයි හිටපන්කො ඕයි');
});

test('Neg_Fun_0010 -  multiple punctuation with negations', async ({ page }) => {
  await page.goto(site);
  await page.getByPlaceholder(inputFeildLocator).fill('Mata eeka ??  karanna baee !!');
  await page.waitForTimeout(2000);
  await expect(page.locator(outputFeildLocator)).toHaveText('මට ඒක කරන්න බෑ !!');
});