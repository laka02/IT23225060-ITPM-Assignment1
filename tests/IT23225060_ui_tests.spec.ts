import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.swifttranslator.com/';

// UI test data
const uiTestCases = [
  {
    id: "Pos_UI_001",
    name: "Translation button functionality",
    type: "positive",
    input: "man gedhara yanavaa",
    expectedContains: "මන්",
    maxResponseTime: 2000,
  },
  {
    id: "Neg_UI_001",
    name: "Input box character limit display",
    type: "negative",
    input: "mama gedhara yanavaa. ".repeat(50), // Long text (>1000 chars)
    shouldFail: "Character counter not visible or doesn't exist",
  },
];

// Run UI tests
test.describe('UI Tests - Swift Translator', () => {
 
  test('Neg_UI_001 - Input box character limit display', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const autocorrectCheckbox = page.locator('input[type="checkbox"]').first();
    if (await autocorrectCheckbox.isChecked()) {
      await autocorrectCheckbox.uncheck();
    }
    
    const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
    
    const longInput = 'mama gedhara yanavaa. '.repeat(50);
    await inputField.fill(longInput);
    await page.waitForTimeout(1000);
    
    // Force fail by expecting character counter to exist
    const characterCounter = page.locator('.character-count, .char-count, #char-counter');
    await expect(characterCounter).toBeVisible(); // This will FAIL
  });
});
