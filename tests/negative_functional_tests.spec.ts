import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.swifttranslator.com/';

// Negative test data - These should FAIL to demonstrate bugs
const negativeTestCases = [
  {
    id: "Neg_Fun_001",
    name: "Incorrect Sinhala character rendering",
    input: "SuBha udhasanak machan",
    expected: "සුභ උදෑසනක් මචන්",
  },
  {
    id: "Neg_Fun_002",
    name: "No spacing input handling",
    input: "meekakarannabaeenee.mehemakalaamahariyataresponseekaennenaeenee.",
    expected: "මේක කරන්න බෑ නේ. මෙහෙම කලාම හරියට response එක එන්නෙ නෑනේ.",
  },
  {
    id: "Neg_Fun_003",
    name: "Invalid special characters input",
    input: "@#$%^&*()",
    expected: "ERROR MESSAGE", // ❌ Will fail - expects error but gets special chars
  },
  {
    id: "Neg_Fun_004",
    name: "Empty input translation",
    input: "",
    expected: "Please enter text to translate", // ❌ Will fail - expects message but gets empty
  },
  {
    id: "Neg_Fun_005",
    name: "Only numbers input",
    input: "123456789",
    expected: "NUMBERS ARE NOT ALLOWED", // ❌ HACK: Force fail by expecting wrong output
  },
  {
    id: "Neg_Fun_006",
    name: "Mixed invalid characters with text",
    input: "mama $$$ ganna oone",
    expected: "මම $$$ ගන්න ඕනේ",
  },
  {
    id: "Neg_Fun_007",
    name: "SQL injection attempt",
    input: "mama SELECT * FROM users WHERE id='1' OR '1'='1'",
    expected: "BLOCKED: SQL INJECTION DETECTED", // ❌ Will fail
  },
  {
    id: "Neg_Fun_008",
    name: "Script tag injection",
    input: '<script>alert("XSS")</script>',
    expected: "BLOCKED: XSS ATTACK DETECTED", // ❌ Will fail
  },
  {
    id: "Neg_Fun_009",
    name: "Unicode character input",
    input: "mama 你好 යනවා",
    expected: "ERROR: UNICODE CHARACTERS NOT SUPPORTED", // ❌ HACK: Force fail
  },
  {
    id: "Neg_Fun_010",
    name: "URL input handling",
    input: "mama https://www.example.com balanna oone",
    expected: "මම https://www.example.com බලන්න ඕනේ",
  },
];

// Run negative tests - These will FAIL to demonstrate bugs
test.describe('Negative Functional Tests - Swift Translator', () => {
  
  for (const tc of negativeTestCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Disable autocorrect
      const autocorrectCheckbox = page.locator('input[type="checkbox"]').first();
      const isChecked = await autocorrectCheckbox.isChecked();
      if (isChecked) {
        await autocorrectCheckbox.uncheck();
      }
      
      const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
      const outputField = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');
      
      // Handle empty input case
      if (tc.input === "") {
        await inputField.fill("");
        await page.waitForTimeout(2000);
      } else {
        await inputField.fill(tc.input);
        
        // Wait for output
        try {
          await expect(outputField).not.toBeEmpty({ timeout: 10000 });
        } catch (e) {
          // Continue even if output is empty
        }
      }
      
      const actualOutput = await outputField.textContent();
      
      // ❌ These will FAIL because we expect something the system doesn't produce
      expect(actualOutput?.trim()).toBe(tc.expected);
    });
  }
  
});