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
- **TypeScript** (will be installed automatically via npm)

To check your versions:
```bash
node --version
npm --version
```

### 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/laka02/IT23225060-ITPM-Assignment1.git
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
npm run test:ui-tests
```

#### Run tests in debug mode
```bash
npm run test:debug
```

### 📈 Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

This will open an interactive HTML report in your default browser showing:
- Test execution results
- Screenshots of failures
- Detailed error messages
- Execution time for each test
- Video recordings of failed tests

### 📁 Project Structure
```
IT23225060-ITPM-Assignment1/
├── tests/
│   ├── positive_functional_tests.spec.ts  # 24 positive test cases
│   ├── negative_functional_tests.spec.ts  # 10 negative test cases
│   └── ui_tests.spec.ts                   # 2 UI test cases
├── playwright.config.ts                    # Playwright configuration (TypeScript)
├── tsconfig.json                           # TypeScript configuration
├── package.json                            # Project dependencies
├── package-lock.json                       # Dependency lock file
├── README.md                               # This file
├── IT23225060_test_cases.xlsx             # Test case documentation
├── git_repository_link.txt                 # GitHub repository link
└── .gitignore                              # Git ignore rules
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

The `playwright.config.ts` file contains:
- Test directory configuration (`./tests`)
- Browser settings (Chromium by default)
- Screenshot and video capture on failure
- Timeout configurations (actionTimeout: 10s, navigationTimeout: 30s)
- Reporter settings (HTML, List, JSON)
- Base URL: https://www.swifttranslator.com/

The `tsconfig.json` file contains TypeScript compiler options for the project.

### 🔍 Important Notes

1. **Selectors**: The test files use the correct selectors:
   - Input field: `page.getByPlaceholder('Input Your Singlish Text Here.')`
   - Output field: CSS selector for the output div

2. **Timing**: Tests include appropriate wait conditions to allow for real-time translation. The output field waits up to 10 seconds for content to appear.

3. **Expected Outputs**: All expected outputs are based on the test case documentation in `IT23225060_test_cases.xlsx`.

4. **TypeScript**: This project uses TypeScript. All test files are in `.ts` format and will be compiled automatically by Playwright.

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
- Increase timeout in `playwright.config.ts`
- Check your internet connection speed
- Verify the website is accessible: https://www.swifttranslator.com/

### 🔗 Repository Access

**GitHub Repository**: The repository link is provided in `git_repository_link.txt`

**Important**: Ensure the repository is **publicly accessible** for evaluation purposes. Repositories that cannot be accessed during marking will not be evaluated.

### 📧 Contact
- **Student ID**: IT23225060
- **Module**: IT3040 - ITPM
- **Assignment**: Assignment 1 - Semester 2

### 📄 License
This project is created for educational purposes as part of SLIIT coursework.

---

**Last Updated**: January 2026