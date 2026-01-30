import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.swifttranslator.com/';

// Negative test data - These should FAIL
const negativeTestCases = [
  {
    id: "Neg_Fun_001",
    name: "Incorrect Sinhala character rendering",
    input: "SuBha udhasanak machan",
    expected: "සුභ උදෑසනක් මචන්",
    actualExpected: "සුභ උදසනක් මචන්", // Wrong output (missing vowel sign)
  },
  {
    id: "Neg_Fun_002",
    name: "No spacing input handling",
    input: "meekakarannabaeenee.mehemakalaamahariyataresponseekaennenaeenee.",
    expected: "මේක කරන්න බෑ නේ. මෙහෙම කලාම හරියට response එක එන්නෙ නෑනේ.",
    shouldFail: "no proper spacing",
  },
  {
    id: "Neg_Fun_003",
    name: "Invalid special characters input",
    input: "@#$%^&*()",
    expected: "Error message or no translation",
    shouldReturn: "@#$%^&*()", // Returns unchanged
  },
  {
    id: "Neg_Fun_004",
    name: "Empty input translation",
    input: "",
    expected: 'Error: "Please enter text to translate"',
    shouldReturn: "", // No error message
  },
  {
    id: "Neg_Fun_005",
    name: "Only numbers input",
    input: "123456789",
    expected: "123456789",
    shouldContain: "වන 123456789", // System adds Sinhala text
  },
  {
    id: "Neg_Fun_006",
    name: "Mixed invalid characters with text",
    input: "mama $$$ ganna oone",
    expected: "මම $$$ ගන්න ඕනේ",
    shouldNotContain: "$$$", // Special characters removed
  },
  {
    id: "Neg_Fun_007",
    name: "SQL injection attempt",
    input: "mama SELECT * FROM users WHERE id='1' OR '1'='1'",
    expected: "Error or safe handling",
    shouldContain: "SELECT", // Processes SQL as text instead of sanitizing
  },
  {
    id: "Neg_Fun_008",
    name: "Script tag injection",
    input: '<script>alert("XSS")</script>',
    expected: "Error or escaped output",
    shouldContain: "<script>", // Doesn't escape HTML/JavaScript
  },
  {
    id: "Neg_Fun_009",
    name: "Unicode character input",
    input: "mama 你好 යනවා",
    expected: "මම 你好 යනවා",
    shouldNotContain: "你好", // Unicode characters lost
  },
  {
    id: "Neg_Fun_010",
    name: "URL input handling",
    input: "mama https://www.example.com balanna oone",
    expected: "මම https://www.example.com බලන්න ඕනේ",
    shouldContain: "://www.example.com", // URL partially corrupted
    shouldNotContain: "https://", // Protocol prefix removed
  },
];

// Run negative tests
test.describe('Negative Functional Tests - Swift Translator', () => {
  
  for (const tc of negativeTestCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto(BASE_URL);
      
      const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
      const outputField = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');
      
      // Handle empty input case
      if (tc.input === "") {
        await inputField.fill("");
        await page.waitForTimeout(2000);
      } else {
        await inputField.fill(tc.input);
        await expect(outputField).not.toBeEmpty({ timeout: 10000 }).catch(() => {
          // It's ok if output is empty for some negative tests
        });
      }
      
      const actualOutput = await outputField.textContent();
      
      // These tests should FAIL - verify the failure happens as documented
      if (tc.shouldReturn) {
        expect(actualOutput?.trim()).toBe(tc.shouldReturn);
      } else if (tc.shouldContain) {
        expect(actualOutput).toContain(tc.shouldContain);
      } else if (tc.shouldNotContain) {
        expect(actualOutput).not.toContain(tc.shouldNotContain);
      } else if (tc.actualExpected) {
        // Check if output is wrong (not the expected correct output)
        expect(actualOutput?.trim()).not.toBe(tc.expected);
        expect(actualOutput?.trim()).toContain(tc.actualExpected.split(' ')[1]); // Contains wrong output
      } else {
        // Default: should not match expected output (failure case)
        expect(actualOutput?.trim()).not.toBe(tc.expected);
      }
    });
  }
  
});