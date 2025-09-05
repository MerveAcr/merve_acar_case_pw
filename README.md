# Insider Automation Testing Framework

A comprehensive Playwright automation testing framework for the Insider website, implementing the Page Object Model (POM) design pattern with TypeScript and native Playwright reporting.

## 🎯 Test Case Implementation

This framework implements the following test scenario:

1. **Visit** `https://useinsider.com/` and verify the home page is opened
2. **Select** the "Company" menu in the navigation bar, select "Careers" and verify Career page, its Locations, Teams, and Life at Insider blocks are open
3. **Navigate** to `https://useinsider.com/careers/quality-assurance/`, click "See all QA jobs", filter jobs by Location: "Istanbul, Turkey", and Department: "Quality Assurance", check the presence of the jobs list
4. **Verify** that all jobs' Position contains "Quality Assurance", Department contains "Quality Assurance", and Location contains "Istanbul, Turkey"
5. **Click** the "View Role" button and verify redirection to the Lever Application form page

## 🏗️ Framework Architecture

### Page Object Model (POM)
- **BasePage**: Common functionality for all page objects
- **HomePage**: Home page specific elements and methods
- **CareersPage**: Careers page functionality (Locations, Teams, Life at Insider blocks)
- **QualityAssurancePage**: Quality Assurance page with "See all QA jobs" functionality
- **QAJobsPage**: QA jobs listing page with filtering capabilities
- **GlobalNavigationPage**: Shared navigation functionality across all pages

### Key Features
- **TypeScript**: Type-safe development with enums for navigation menu items and filter options
- **Centralized Test Data**: All URLs, filter values, and expected text in `TestData.ts`
- **Optimized Selectors**: Clean XPath and CSS selectors with parameterized navigation
- **Native Playwright Reporting**: Using `test.step` for clear test reporting
- **Error Handling**: Descriptive error messages for better debugging
- **New Tab Handling**: Proper handling of new tab interactions (View Role button)
- **Smart Waits**: Intelligent element waits instead of hard sleeps
- **Type-Safe Filtering**: Enum-based filter options to prevent typos

## 📁 Project Structure

```
├── src/
│   ├── pages/
│   │   ├── BasePage.ts              # Base page object with common methods
│   │   ├── HomePage.ts              # Home page object
│   │   ├── CareersPage.ts           # Careers page object
│   │   ├── QualityAssurancePage.ts  # Quality Assurance page object
│   │   ├── QAJobsPage.ts            # QA jobs listing page object
│   │   └── GlobalNavigationPage.ts  # Global navigation functionality
│   └── utils/
│       ├── TestData.ts              # Centralized test data constants
│       ├── NavigationMenu.ts        # Navigation menu enums and utilities
│       └── FilterOptions.ts         # Filter option enums for job listings
├── tests/
│   └── insider-careers-test.spec.ts # Main test file
├── playwright.config.ts             # Playwright configuration
├── package.json                     # Dependencies and scripts
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers
```

### Running Tests
```bash
# Run all tests (Chromium browser)
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug


# View test report
npm run test:report

# View test traces
npm run test:trace
```

## 📋 Test Data Management

All test data is centralized in `src/utils/TestData.ts`:

```typescript
export class TestData {
  // URLs
  static readonly BASE_URL = 'https://useinsider.com';
  static readonly HOME_PAGE_URL = 'https://useinsider.com/';
  static readonly CAREERS_PAGE_URL = 'https://useinsider.com/careers/';
  static readonly QA_JOBS_PAGE_URL = 'https://useinsider.com/careers/quality-assurance/';

  // Navigation elements (using enums for type safety)
  static readonly COMPANY_MENU_TEXT = MainMenuItems.COMPANY;
  static readonly CAREERS_OPTION_TEXT = CompanySubMenuItems.CAREERS;

  // Filter options (using enums for type safety)
  static readonly LOCATION_ISTANBUL = LocationFilterOptions.ISTANBUL_TURKIYE;
  static readonly DEPARTMENT_QA = DepartmentFilterOptions.QUALITY_ASSURANCE;

  // Expected text content
  static readonly EXPECTED_POSITION_TEXT = 'Quality Assurance';
  static readonly EXPECTED_DEPARTMENT_TEXT = 'Quality Assurance';
  static readonly EXPECTED_LOCATION_TEXT = 'Istanbul, Turkiye';

  // Timeouts
  static readonly DEFAULT_TIMEOUT = 10000;
  static readonly LONG_TIMEOUT = 30000;
  static readonly SHORT_TIMEOUT = 5000;

  // Lever application URL pattern
  static readonly LEVER_URL_PATTERN = /lever\.co/;
}
```

## 🧭 Navigation System

The framework uses a type-safe navigation system with enums:

```typescript
// Navigation enums
export enum MainMenuItems {
  COMPANY = 'Company',
  PLATFORM = 'Platform',
  SOLUTIONS = 'Solutions',
  CUSTOMERS = 'Customers',
  RESOURCES = 'Resources'
}

export enum CompanySubMenuItems {
  ABOUT_US = 'About Us',
  NEWSROOM = 'Newsroom',
  PARTNERSHIPS = 'Partnerships',
  CAREERS = 'Careers',
  CONTACT_US = 'Contact Us'
}
```

### Usage Examples
```typescript
// Type-safe navigation
await homePage.globalNavigation.navigateViaCompanyMenu(CompanySubMenuItems.CAREERS);

// Verify navigation elements
await homePage.globalNavigation.verifyMainMenuPresent(MainMenuItems.COMPANY);
```

## 🎨 Page Object Examples

### HomePage
```typescript
export class HomePage extends BasePage {
  private readonly heroSection: Locator;
  private readonly mainContent: Locator;
  public readonly globalNavigation: GlobalNavigationPage;

  async navigateToHomePage(): Promise<void> {
    await this.navigateTo(TestData.HOME_PAGE_URL);
  }

  async verifyHomePageOpened(): Promise<void> {
    await this.verifyCurrentUrl(/useinsider\.com/);
    await this.verifyElementVisible(this.globalNavigation['insiderLogo'], 'Insider logo');
  }
}
```

### QAJobsPage
```typescript
export class QAJobsPage extends BasePage {
  private readonly locationFilter: Locator;
  private readonly departmentFilter: Locator;
  private readonly jobItems: Locator;
  private readonly viewRoleButton: Locator;

  // Type-safe filtering with enums
  async filterJobs(location: LocationFilterOptions, department: DepartmentFilterOptions): Promise<void> {
    await this.filterByLocation(location);
    await this.filterByDepartment(department);
    await this.waitForElement(this.jobsList);
  }

  // New tab handling for View Role button
  async clickFirstViewRoleButton(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.clickElement(this.viewRoleButton.first(), 'First View Role button')
    ]);
    await newPage.waitForLoadState('networkidle');
    return newPage;
  }

  // Direct verification without text extraction
  async verifyAllJobsContainPosition(expectedText: string): Promise<void> {
    const jobCount = await this.getJobItemsCount();
    for (let i = 0; i < jobCount; i++) {
      await this.verifyElementText(this.jobPosition.nth(i), expectedText, `Job position ${i + 1}`);
    }
  }
}
```

## 🔧 Configuration

### Playwright Config
```typescript
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 90000,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],
  use: {
    baseURL: TestData.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: TestData.LONG_TIMEOUT,
    navigationTimeout: TestData.LONG_TIMEOUT,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

## 📈 Best Practices

1. **Page Object Model**: Keep page logic separate from test logic
2. **Selector Strategy**: Use clean, parameterized selectors with optimized XPath and CSS
3. **Type Safety**: Use enums and type-safe methods to prevent typos
4. **Assertions**: Add comprehensive assertions for verification
5. **Test Data Management**: Use centralized TestData constants with enum integration
6. **Reusable Methods**: Create parameterized functions for common operations
7. **Error Handling**: Implement proper error handling with descriptive messages
8. **Smart Waits**: Use intelligent element waits instead of hard sleeps
9. **New Tab Handling**: Properly handle new tab interactions with Promise.all()
10. **Native Playwright Features**: Leverage Playwright's built-in capabilities

## 🎯 Test Execution

The main test file `tests/insider-careers-test.spec.ts` contains:

- **Complete test flow** implementing all 5 required steps with `test.step` reporting
- **Type-safe navigation** using enums from NavigationMenu.ts
- **Centralized test data** usage with enum-based filter options
- **New tab handling** for View Role button interactions
- **Comprehensive error handling** with descriptive error messages
- **Smart waits** and proper element verification
- **Global navigation integration** across all page objects

## 📊 Reporting

The framework generates:
- **HTML Report**: Detailed test results with screenshots and step-by-step execution
- **JSON Report**: Machine-readable test results for CI/CD integration
- **JUnit Report**: Standard XML format for CI/CD systems
- **Screenshots**: Captured automatically on test failures
- **Videos**: Recorded for failed tests with full browser interaction
- **Traces**: Detailed execution traces for debugging complex issues

## 🚀 Framework Highlights

- **Production-Ready**: Clean, maintainable, and scalable automation testing practices
- **Type-Safe**: Comprehensive TypeScript implementation with enums and interfaces
- **Modern**: Uses latest Playwright features and best practices
- **Comprehensive**: Covers all aspects of the Page Object Model pattern
- **Robust**: Handles edge cases like new tabs, dynamic content, and network delays
