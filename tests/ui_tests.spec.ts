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
  
  // Pos_UI_001: Real-time translation functionality
  test('Pos_UI_001 - Translation button functionality', async ({ page }) => {
    const tc = uiTestCases[0];
    await page.goto(BASE_URL);
    
    const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
    const outputField = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');
    
    // Measure response time
    const startTime = Date.now();
    await inputField.fill(tc.input);
    await expect(outputField).not.toBeEmpty({ timeout: 10000 });
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    // Verify response time
    expect(responseTime).toBeLessThan(tc.maxResponseTime!);
    
    // Verify output is correct
    const actualOutput = await outputField.textContent();
    expect(actualOutput?.trim()).toContain(tc.expectedContains);
    
    // Verify output field is visible
    await expect(outputField).toBeVisible();
    
    // Verify output formatting
    const outputStyles = await outputField.evaluate((el) => {
      // @ts-ignore - window is available in browser context
      const styles = window.getComputedStyle(el);
      return {
        display: styles.display,
        visibility: styles.visibility,
      };
    });
    
    expect(outputStyles.display).not.toBe('none');
    expect(outputStyles.visibility).not.toBe('hidden');
    
    console.log(`✓ Response time: ${responseTime}ms`);
  });

  // Neg_UI_001: Character counter validation
  test('Neg_UI_001 - Input box character limit display', async ({ page }) => {
    const tc = uiTestCases[1];
    await page.goto(BASE_URL);
    
    const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
    
    // Type long input
    await inputField.fill(tc.input);
    await page.waitForTimeout(1000);
    
    // Look for character counter element (try multiple possible selectors)
    const possibleCounterSelectors = [
      '.character-count',
      '.char-count',
      '#char-counter',
      '[class*="counter"]',
      '[class*="count"]',
      '[id*="counter"]',
      '[id*="count"]',
      'span:has-text("character")',
      'div:has-text("character")',
    ];
    
    let characterCounter = null;
    let counterExists = false;
    
    for (const selector of possibleCounterSelectors) {
      try {
        const element = page.locator(selector);
        const count = await element.count();
        if (count > 0) {
          characterCounter = element;
          counterExists = true;
          break;
        }
      } catch (error) {
        // Continue to next selector
      }
    }
    
    if (counterExists && characterCounter) {
      // Counter exists, check if it's visible (should fail)
      const isVisible = await characterCounter.isVisible();
      expect(isVisible).toBe(false); // This is the failure
      console.log('✓ Character counter exists but not visible');
    } else {
      // Counter does not exist (this is the failure)
      expect(counterExists).toBe(false);
      console.log('✓ Character counter does not exist');
    }
    
    // Verify user has no feedback about input length
    const inputValue = await inputField.inputValue();
    expect(inputValue.length).toBeGreaterThan(1000);
    
    // Try to find any text showing character count
    const pageContent = await page.content();
    const hasCharacterInfo = pageContent.includes('character') || 
                            pageContent.includes('Character') || 
                            pageContent.includes('limit') ||
                            pageContent.includes('Limit');
    
    // Should fail - no character information displayed
    expect(hasCharacterInfo).toBe(false);
  });
  
});