# Playwright Test Suite - IT23225060

This repository contains automated test cases for Assignment 1, implemented using Playwright testing framework with TypeScript.

## 📋 Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (version 16 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`
- **TypeScript** (will be installed via npm)

## 🚀 Installation

### Step 1: Install Dependencies

Navigate to the project directory and install the required dependencies:

```bash
npm install
```

This will install Playwright, TypeScript, and all other required packages.

### Step 2: Install Playwright Browsers

After installing dependencies, install the Playwright browsers:

```bash
npx playwright install
```

This will download Chromium, Firefox, and WebKit browsers required for testing.

## 🧪 Running Tests

### Run All Tests

To run all test suites:

```bash
npm test
```

or

```bash
npx playwright test
```

### Run Specific Test Suites

Run only positive functional tests:

```bash
npm run test:positive
```

Run only negative functional tests:

```bash
npm run test:negative
```

Run only UI tests:

```bash
npm run test:ui-tests
```

### Run Tests in UI Mode

For an interactive test runner with a visual interface:

```bash
npm run test:ui
```

### Run Tests in Headed Mode

To see the browser while tests are running:

```bash
npm run test:headed
```

### Run Tests in Debug Mode

To debug tests step by step:

```bash
npm run test:debug
```

## 📁 Project Structure

```
IT23225060/
├── tests/
│   ├── positive_functional_tests.spec.ts    # Tests for valid inputs and expected behaviors
│   ├── negative_functional_tests.spec.ts    # Tests for invalid inputs and error handling
│   └── ui_tests.spec.ts                     # Tests for UI elements and responsiveness
├── playwright.config.ts                      # Playwright configuration file (TypeScript)
├── tsconfig.json                             # TypeScript configuration
├── package.json                              # Node.js dependencies and scripts
├── README.md                                 # This file
├── IT23225060_test_cases.xlsx                # Test case documentation (Excel file)
└── git_repository_link.txt                   # GitHub repository link
```

## 📝 Test Suites

### 1. Positive Functional Tests (`positive_functional_tests.spec.ts`)
Tests that verify the application works correctly with valid inputs:
- Successful login
- Form submission with valid data
- Navigation between pages
- Create, update, and delete operations
- Search and filter functionality
- File upload

### 2. Negative Functional Tests (`negative_functional_tests.spec.ts`)
Tests that verify error handling and validation:
- Invalid login credentials
- Empty required fields
- Invalid email format
- Password validation
- Invalid file types and sizes
- Duplicate item prevention
- Network error handling
- XSS injection prevention

### 3. UI Tests (`ui_tests.spec.ts`)
Tests that verify user interface elements:
- Navigation menu visibility
- Page titles and logos
- Responsive design (mobile, tablet, desktop)
- Loading states
- Button styling and hover effects
- Error and success message styling
- Accessibility features
- Keyboard navigation
- Modal functionality

## ⚙️ Configuration

The `playwright.config.ts` file contains the test configuration. You can modify:

- **TypeScript Configuration**: The `tsconfig.json` file contains TypeScript compiler options.

- **Test directory**: Currently set to `./tests`
- **Browsers**: Configured for Chromium, Firefox, and WebKit
- **Retries**: 2 retries on CI, 0 locally
- **Screenshots**: Captured on failure
- **Videos**: Retained on failure
- **Traces**: Collected on first retry

## 🔧 Customization

### Update Application URL

Before running tests, update the application URL in each test file:

1. Open the test file (e.g., `tests/positive_functional_tests.spec.ts`)
2. Find the `beforeEach` hook
3. Uncomment and update the `page.goto()` line with your application URL:

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto('https://your-application-url.com');
});
```

### Implement Test Cases

The test files contain template tests with `test.skip()`. To implement:

1. Remove the `test.skip()` line
2. Uncomment and modify the example code
3. Update selectors and assertions to match your application

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

This will open an interactive HTML report showing:
- Test results (passed/failed)
- Screenshots of failures
- Videos of test runs
- Execution time

## 🐛 Troubleshooting

### Tests are not running

- Ensure Node.js and npm are installed correctly
- Run `npm install` to install dependencies
- Run `npx playwright install` to install browsers

### Browsers not found

```bash
npx playwright install
```

### Permission errors on Windows

Run PowerShell or Command Prompt as Administrator if you encounter permission issues.

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

## 👤 Author

**IT23225060**

## 📄 License

This project is for educational purposes as part of Assignment 1.

---

**Note**: Remember to update the application URLs in the test files before running the tests. All tests are currently set to skip until implemented with your specific application selectors and logic.
