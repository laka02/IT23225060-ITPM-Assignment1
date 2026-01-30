# IT23225060 - ITPM Assignment 1
## Swift Translator Testing Automation

### 📋 Project Description
This project contains automated test cases for testing the Swift Translator web application (https://www.swifttranslator.com/) using Playwright framework. The tests validate Singlish to Sinhala translation functionality, including positive scenarios, negative scenarios, and UI behavior.

### 📊 Test Coverage
- **24 Positive Functional Tests** - Validating correct translation scenarios
- **10 Negative Functional Tests** - Testing edge cases and error handling
- **2 UI Tests** - Testing user interface behavior and responsiveness

**Total: 36 Test Cases**

### 🛠️ Prerequisites
Before running the tests, ensure you have the following installed:
- **Node.js** version 16.x or higher
- **npm** version 8.x or higher

To check your versions:
```bash
node --version
npm --version
```

### 📦 Installation

1. **Clone the repository**
```bash
git clone <your-github-repo-url>
cd IT23225060-ITPM-Assignment1
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install
```

### 🚀 Running Tests

#### Run all tests
```bash
npm test
```

#### Run tests with visible browser (headed mode)
```bash
npm run test:headed
```

#### Run specific test suites
```bash
# Positive functional tests only
npm run test:positive

# Negative functional tests only
npm run test:negative

# UI tests only
npm run test:ui
```

#### Run tests in debug mode
```bash
npm run test:debug
```

### 📈 Viewing Test Reports

After running tests, view the HTML report:
```bash
npm run report
```

This will open an interactive HTML report in your default browser showing:
- Test execution results
- Screenshots of failures
- Detailed error messages
- Execution time for each test

### 📁 Project Structure
```
IT23225060-ITPM-Assignment1/
├── tests/
│   ├── positive_functional_tests.spec.js  # 24 positive test cases
│   ├── negative_functional_tests.spec.js  # 10 negative test cases
│   └── ui_tests.spec.js                   # 2 UI test cases
├── playwright.config.js                    # Playwright configuration
├── package.json                            # Project dependencies
├── README.md                               # This file
└── IT23225060.xlsx                        # Test case documentation
```

### 📝 Test Case Categories

#### 1. Positive Functional Tests (Pass Expected)
- Mixed language input translation
- Interrogative and imperative forms
- Tense variations (past, present, future)
- Polite vs informal phrasing
- Technical terms and abbreviations
- Punctuation and number handling

#### 2. Negative Functional Tests (Fail Expected)
- Incorrect character rendering
- No spacing input handling
- Special characters validation
- Empty input handling
- Security tests (SQL injection, XSS)
- Unicode character handling
- URL preservation

#### 3. UI Tests
- Real-time output update behavior
- Character counter display validation

### ⚙️ Configuration

The `playwright.config.js` file contains:
- Test directory configuration
- Browser settings (Chromium by default)
- Screenshot and video capture on failure
- Timeout configurations
- Reporter settings

### 🔍 Important Notes

1. **Selectors**: The test files use placeholder selectors (`#singlish-input`, `#sinhala-output`). You need to update these with the actual selectors from the Swift Translator website.

2. **Timing**: Tests include `waitForTimeout(2000)` to allow for real-time translation. Adjust if needed based on actual response times.

3. **Expected Outputs**: All expected outputs are based on the test case documentation in `IT23225060.xlsx`.

### 🐛 Troubleshooting

**Issue: Tests are failing**
- Verify you're connected to the internet
- Check if swifttranslator.com is accessible
- Update the CSS selectors if the website structure has changed

**Issue: Browsers not installed**
```bash
npx playwright install --force
```

**Issue: Tests timing out**
- Increase timeout in `playwright.config.js`
- Check your internet connection speed

### 📧 Contact
- **Student ID**: IT23225060
- **Module**: IT3040 - ITPM
- **Assignment**: Assignment 1 - Semester 1

### 📄 License
This project is created for educational purposes as part of SLIIT coursework.

---

**Last Updated**: January 2026