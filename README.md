# Playwright Automation Framework

A comprehensive end-to-end test automation framework built with Playwright and JavaScript, featuring Page Object Model (POM) pattern, BDD with Cucumber, API testing capabilities, and Allure reporting.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Writing Tests](#writing-tests)
- [Page Object Model](#page-object-model)
- [API Testing](#api-testing)
- [BDD with Cucumber](#bdd-with-cucumber)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This automation framework is designed to test web applications using Playwright, providing:
- **UI Testing**: End-to-end web application testing
- **API Testing**: RESTful API testing capabilities
- **BDD Support**: Behavior-Driven Development with Cucumber
- **Page Object Model**: Maintainable and scalable test architecture
- **Comprehensive Reporting**: Allure reports for detailed test insights

## ✨ Features

- ✅ **Cross-browser Testing**: Support for Chromium, Firefox, and WebKit
- ✅ **Page Object Model**: Clean separation of page logic and test code
- ✅ **BDD Framework**: Cucumber integration for readable test scenarios
- ✅ **API Testing**: Dedicated fixtures and tests for API validation
- ✅ **Test Data Management**: JSON-based test data files
- ✅ **Screenshot Capture**: Automatic screenshots on test failures
- ✅ **Allure Reporting**: Rich HTML reports with test history
- ✅ **Parallel Execution**: Run tests in parallel for faster execution
- ✅ **Retry Mechanism**: Automatic retry for flaky tests
- ✅ **Faker Integration**: Generate dynamic test data

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 14.x or higher ([Download Node.js](https://nodejs.org/))
- **npm**: Comes bundled with Node.js
- **Git**: For cloning the repository ([Download Git](https://git-scm.com/))

## 📁 Project Structure

```
PlaywrightAutomation/
│
├── allure-report/              # Generated Allure HTML reports
├── allure-results/              # Allure test results (raw data)
├── features/                    # Cucumber BDD feature files
│   ├── LoginAndRegister.feature
│   ├── PlaceOrder.feature
│   ├── stepDefinitions/         # Step definition implementations
│   │   ├── LoginAndRegistrSteps.js
│   │   └── PlaceorderSteps.js
│   └── support/                 # Cucumber hooks and support files
│       └── Hooks.js
│
├── fixtures/                    # Playwright fixtures
│   └── ApiFixture.js           # Custom API testing fixtures
│
├── pages/                       # Page Object Model classes
│   ├── POManager.js            # Centralized page object manager
│   ├── Loginpage.js
│   ├── Registerpage.js
│   ├── Productpage.js
│   ├── Checkoutpage.js
│   ├── PlaceOrderpage.js
│   ├── FinalInfoPage.js
│   ├── OrderHistorypage.js
│   └── OrderSummarypage.js
│
├── practiceTests/               # Practice and example tests
│   ├── calendarHandling.spec.js
│   ├── example.spec.js
│   └── webApiComboTests.spec.js
│
├── reports/                     # Cucumber HTML reports
│   └── cucumber-report.html
│
├── Screenshots/                 # Test failure screenshots
│
├── test-results/                # Playwright test execution results
│
├── testData/                    # Test data files (JSON)
│   ├── ApiTestsTestData.json
│   └── ExamplePOTestData.json
│
├── tests/                       # Main test files
│   ├── ExamplePO.spec.js       # Page Object Model tests
│   └── apiTests.spec.js        # API tests
│
├── .gitignore                   # Git ignore rules
├── package.json                 # Project dependencies and scripts
├── playwright.config.js         # Playwright configuration
└── README.md                    # This file
```

## 🚀 Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd PlaywrightAutomation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

4. **Install Allure Commandline** (if not already installed globally):
   ```bash
   npm install -g allure-commandline
   ```

## ⚙️ Configuration

### Playwright Configuration (`playwright.config.js`)

The framework is configured with the following settings:

- **Test Directory**: `./tests`
- **Timeout**: 30 seconds per test
- **Retries**: 1 retry on failure
- **Base URL**: `https://rahulshettyacademy.com`
- **API Base URL**: `https://api.restful-api.dev`
- **Headless Mode**: Disabled (browser visible during execution)
- **Screenshots**: Captured only on failure
- **Traces**: Captured only on failure
- **Reporter**: List reporter + Allure Playwright

### Browser Configuration

Currently configured for **Chromium** only. To enable other browsers, uncomment the respective sections in `playwright.config.js`:

```javascript
{
  name: 'firefox',
  use: { ...devices['Desktop Firefox'] },
},
{
  name: 'webkit',
  use: { ...devices['Desktop Safari'] },
}
```

## 🏃 Running Tests

### Run All Tests

```bash
npm test
```

### Run Cucumber BDD Tests

```bash
# Run all Cucumber tests
npm test

# Run regression tests
npm run regression

# Run smoke tests
npm run smoke
```

### Run Specific Test Files

```bash
# Run a specific test file
npx playwright test tests/ExamplePO.spec.js

# Run API tests only
npx playwright test tests/apiTests.spec.js

# Run with specific browser
npx playwright test --project=chromium
```

### Run Tests in UI Mode

```bash
npx playwright test --ui
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests in Headless Mode

Update `playwright.config.js` to set `headless: true`, or override via command line:

```bash
npx playwright test --headed=false
```

## 📊 Test Reports

### Allure Reports

1. **Generate Allure Report**:
   ```bash
   allure generate allure-results --clean
   ```

2. **Open Allure Report**:
   ```bash
   allure open allure-report
   ```

The Allure report provides:
- Test execution history
- Test duration trends
- Screenshots and traces for failed tests
- Test categories and behaviors
- Environment information

### Cucumber HTML Reports

Cucumber reports are automatically generated in the `reports/` directory when running regression tests:

```bash
npm run regression
```

Open `reports/cucumber-report.html` in your browser to view the report.

### Playwright HTML Reports

Playwright generates its own HTML reports:

```bash
npx playwright show-report
```

## ✍️ Writing Tests

### Page Object Model Tests

Example test using POM:

```javascript
const { test, expect } = require('@playwright/test');
const POManager = require('../pages/POManager');
const data = require('../testData/ExamplePOTestData.json');

test('Login with valid credentials', async ({ page }) => {
  await page.goto('/client/');
  const poManager = new POManager(page);
  const loginpage = poManager.getLoginPage();
  const productpage = poManager.getProductPage();
  
  await loginpage.login(data.email, data.password);
  await expect(productpage.signoutBtn).toBeVisible();
});
```

### API Tests

Example API test using fixtures:

```javascript
const {test, expect } = require('../fixtures/ApiFixture');
const apiPayload = require('../testData/ApiTestsTestData.json');

test('Get the single object via API', async ({ request, apiBaseUrl }) => {
  const response = await request.get(`${apiBaseUrl}/objects/${objectId}`);
  expect(response.status()).toBe(200);
  const resdata = await response.json();
  expect(resdata.id).toBe(objectId);
});
```

## 🏗️ Page Object Model

The framework uses the Page Object Model pattern for maintainability:

### POManager

The `POManager` class centralizes all page objects:

```javascript
const poManager = new POManager(page);
const loginpage = poManager.getLoginPage();
const productpage = poManager.getProductPage();
```

### Creating a New Page Object

1. Create a new file in the `pages/` directory:
   ```javascript
   class NewPage {
     constructor(page) {
       this.page = page;
       this.someElement = page.locator('selector');
     }
     
     async someAction() {
       await this.someElement.click();
     }
   }
   module.exports = NewPage;
   ```

2. Add it to `POManager.js`:
   ```javascript
   const NewPage = require('./NewPage');
   
   constructor(page) {
     // ... existing code
     this.newPage = new NewPage(this.page);
   }
   
   getNewPage() {
     return this.newPage;
   }
   ```

## 🔌 API Testing

The framework includes dedicated fixtures for API testing:

### API Fixture

Located in `fixtures/ApiFixture.js`, it provides:
- `request`: Playwright API request context
- `apiBaseUrl`: Base URL for API endpoints

### API Test Example

```javascript
const {test, expect } = require('../fixtures/ApiFixture');

test('Create object via API', async ({ request, apiBaseUrl }) => {
  const response = await request.post(`${apiBaseUrl}/objects`, {
    data: { name: 'Test', data: { price: 100 } }
  });
  expect(response.status()).toBe(200);
});
```

## 🥒 BDD with Cucumber

### Feature Files

Feature files are located in the `features/` directory:

```gherkin
Feature: User login and user register

  Background:
    Given user is on login page
  
  @Regression
  Scenario: login with valid credentials
    When user enters username "email@example.com" and password "password"
    Then user should be redirected to the product page
```

### Step Definitions

Step definitions are in `features/stepDefinitions/`:

```javascript
const { When, Then } = require('@cucumber/cucumber');

When('user enters username {string} and password {string}', async function (username, password) {
  const loginpage = this.poManager.getLoginPage();
  await loginpage.login(username, password);
});
```

### Tags

Use tags to organize and filter tests:

- `@Regression`: Full regression suite
- `@Smoke`: Critical smoke tests

Run tagged tests:
```bash
npm run regression  # Runs @Regression tagged tests
npm run smoke       # Runs @Smoke tagged tests
```

## 📝 Test Data Management

Test data is stored in JSON files under `testData/`:

- `ExamplePOTestData.json`: UI test data
- `ApiTestsTestData.json`: API test data

Example structure:
```json
{
  "email": "test@example.com",
  "password": "password123",
  "productName": "ADIDAS ORIGINAL"
}
```

### Using Faker for Dynamic Data

```javascript
const { faker } = require('@faker-js/faker');

await registerpage.enterEmail(faker.internet.email());
await registerpage.enterFirstName(faker.person.firstName());
```

## 🎯 Best Practices

1. **Page Object Model**: Always use POM for UI interactions
2. **Test Data**: Store test data in JSON files, not hardcoded in tests
3. **Wait Strategies**: Use appropriate wait strategies (`waitForLoadState`, `toBeVisible`, etc.)
4. **Assertions**: Use Playwright's built-in assertions (`expect`)
5. **Error Handling**: Let Playwright handle retries and failures
6. **Screenshots**: Screenshots are automatically captured on failures
7. **Clean Code**: Keep tests readable and maintainable
8. **Tags**: Use Cucumber tags to organize test suites

## 🐛 Troubleshooting

### Common Issues

1. **Tests fail with timeout**:
   - Increase timeout in `playwright.config.js`
   - Check network connectivity
   - Verify base URL is accessible

2. **Browser not launching**:
   - Run `npx playwright install` to install browsers
   - Check if headless mode is correctly configured

3. **Allure report not generating**:
   - Ensure `allure-commandline` is installed globally
   - Check that `allure-results/` directory contains test results

4. **Cucumber tests not running**:
   - Verify feature files are in `features/` directory
   - Check step definitions match feature file steps
   - Ensure `@cucumber/cucumber` is installed

5. **API tests failing**:
   - Verify API base URL is correct
   - Check network connectivity
   - Validate API endpoints are accessible

### Debug Mode

Run tests in debug mode to step through execution:

```bash
npx playwright test --debug
```

### Verbose Logging

Enable verbose logging:

```bash
DEBUG=pw:api npx playwright test
```

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Allure Framework](https://docs.qameta.io/allure/)
- [Faker.js Documentation](https://fakerjs.dev/)

## 🤝 Contributing

When contributing to this project:

1. Follow the existing code structure and patterns
2. Write clear, descriptive test names
3. Use Page Object Model for UI tests
4. Add appropriate tags to Cucumber scenarios
5. Update test data files as needed
6. Ensure all tests pass before submitting

## 📄 License

This project is for educational and testing purposes.

## 👤 Author

Created for automation testing purposes.

---

**Happy Testing! 🚀**

