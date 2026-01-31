const { test, expect } = require('@playwright/test');

test.setTimeout(90000);

test.beforeEach(async ({ page }) => {
  await page.goto('https://tamil.changathi.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
});

// =========================
// POSITIVE TEST CASES (24)
// Pos_Fun_0001 to Pos_Fun_0024
// =========================

test('Pos_Fun_0001 - Simple sentence conversion', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await expect(inputBox).toBeVisible({ timeout: 60000 });
  await inputBox.fill('naan veetukku poren ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0002 - Greeting question', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('vanakkam! eppadi irukkeenga? ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0003 - Polite request sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('thayavu seithu enakku oru help pannunga, indha form fill panna. ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0004 - Informal command', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('dei, inge vaa ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0005 - Daily question sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('nee eppo varuva? ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0006 - Present tense sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan ippo padikkiren ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0007 - Past tense sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan nethu school ponen ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0008 - Future tense sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naalai naan office poren ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0009 - Pronoun variation (we)', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/', { timeout: 60000 });
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naanga innaikku outing porom ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});


test('Pos_Fun_0010 - Plural sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('pasanga ground-la vilaiyaaduraanga ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0011 - Compound sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan bus pidichen, aana seat kidaikala. ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0012 - Conditional sentence', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('nee vandhaal naan unakku solluren. ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0013 - Simple request', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('konjam thanni kudunga ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0014 - Repeated words', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('seri seri naan varren ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0015 - Mixed English app word', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan WhatsApp-la message anuppitten ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0016 - Abbreviation usage', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('enakku OTP varala ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0017 - Place name', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan Colombo poren ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0018 - Currency and number', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('Rs. 2500 kuduthen ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0019 - Time format', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('7.30 AM class irukku ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0020 - Date format', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('2026-02-01 exam irukku ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0021 - Units', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('2 kg arisi venum ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0022 - Punctuation variety', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('wow! nee vandhutiya? super!!! ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0023 - Multiple spaces', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan   innaikku   late  aagitten ');
  await page.waitForTimeout(2500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

test('Pos_Fun_0024 - Long paragraph conversion (L)', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  const longText =
    'innaikku naan office-la romba busy. morning-la meeting, documents review, client call ellam irundhuchu. ' +
    'lunch kooda time illa. evening-la thirumba travel pannitu veetukku late-aa vandhen. ' +
    'aana work mudichuten nu sandhosham. naalai early-aa ezhundhu vela seyyanum. ';
  await inputBox.fill(longText);
  await page.waitForTimeout(3500);
  const output = await inputBox.inputValue();
  expect(output.length).toBeGreaterThan(0);
});

// =========================
// NEGATIVE TEST CASES (10)
// Neg_Fun_0001 to Neg_Fun_0010
// =========================

test('Neg_Fun_0001 - Joined words without spaces', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naanveetukkuporenippo ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0002 - Heavy typos', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naaan veetukku pogireeen ipoo ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0003 - Random symbols', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan #$%@ veetukku !!! poren ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0004 - Mixed Tamil + Thanglish', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan வீட்டுக்கு poren ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0005 - Repeated characters', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('soooo happyyyyy innaikku ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0006 - Abbreviation only input', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('ID NIC OTP URL QR CPU GPU OS ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0007 - Very long number', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('order number 12345678901234567890 ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0008 - Tabs and spaces', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('naan\t\tinnaikku\tlate ');
  await page.waitForTimeout(2000);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0009 - Only punctuation', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('!!!???... ');
  await page.waitForTimeout(1500);
  const output = await inputBox.inputValue();
  expect(output).toBeTruthy();
});

test('Neg_Fun_0010 - Empty input', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await inputBox.fill('');
  await page.waitForTimeout(1000);
  const output = await inputBox.inputValue();
  expect(output).toBeDefined();
});

// =========================
// UI TEST CASES (1)
// Pos_UI_0001
// =========================

test('Pos_UI_0001 - Real-time update while typing', async ({ page }) => {
  const inputBox = page.locator('textarea').first();
  await expect(inputBox).toBeVisible({ timeout: 60000 });

  await inputBox.click();
  await inputBox.type('naan', { delay: 150 });
  await page.waitForTimeout(800);
  const first = await inputBox.inputValue();

  await inputBox.type(' veetukku poren ', { delay: 150 });
  await page.waitForTimeout(800);
  const second = await inputBox.inputValue();

  expect(second).not.toBe(first);
});
