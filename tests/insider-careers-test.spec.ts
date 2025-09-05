import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { CareersPage } from '../src/pages/CareersPage';
import { QualityAssurancePage } from '../src/pages/QualityAssurancePage';
import { QAJobsPage } from '../src/pages/QAJobsPage';
import { TestData } from '../src/utils/TestData';
import { CompanySubMenuItems } from '../src/utils/NavigationMenu';

test.describe('Insider Careers Test Suite', () => {
  let homePage: HomePage;
  let careersPage: CareersPage;
  let qualityAssurancePage: QualityAssurancePage;
  let qaJobsPage: QAJobsPage;

  test.beforeEach(async ({ page }: { page: any }) => {
    // Initialize page objects
    homePage = new HomePage(page);
    careersPage = new CareersPage(page);
    qualityAssurancePage = new QualityAssurancePage(page);
    qaJobsPage = new QAJobsPage(page);
  });

  test('Complete Insider Careers Test Flow', async ({ isMobile, page }: { isMobile: boolean, page: any }) => {
    // Test Step 1: Visit https://useinsider.com/ and check Insider home page is opened or not
    await test.step('Step 1: Navigate to Insider home page and verify it is opened', async () => {
      await homePage.navigateToHomePage();
      await homePage.verifyHomePageOpened();
      await homePage.globalNavigation.verifyNavigationBarPresent();
      await homePage.globalNavigation.verifyMainMenuPresent(TestData.COMPANY_MENU_TEXT);
    });

    // Test Step 2: Select the "Company" menu in the navigation bar, select "Careers" and check Career page
    await test.step('Step 2: Navigate to Careers page via Company menu and verify all blocks are present', async () => {
     await homePage.globalNavigation.navigateViaCompanyMenu(CompanySubMenuItems.CAREERS);      
      await careersPage.verifyCareersPageOpened();
      await careersPage.verifyAllCareerBlocksPresent();
    });

    // Test Step 3: Go to QA jobs page, click "See all QA jobs", filter jobs by Location and Department
    await test.step('Step 3: Navigate to QA jobs page and filter jobs by Location and Department', async () => {
      await qualityAssurancePage.navigateToQualityAssurancePage();
      await qualityAssurancePage.verifyQualityAssurancePageOpened();
      await qualityAssurancePage.clickSeeAllQAJobsButton();
      await qaJobsPage.verifyJobsListPresent();
      
      // Filter jobs by Location: "Istanbul, Turkey" and Department: "Quality Assurance"
      await qaJobsPage.filterJobs(TestData.LOCATION_ISTANBUL, TestData.DEPARTMENT_QA);
      await qaJobsPage.verifyJobsListPresent();
    });

    // Test Step 4: Check that all jobs contain the expected Position, Department, and Location
    await test.step('Step 4: Verify all filtered jobs contain expected Position, Department, and Location', async () => {
      const jobCount = await qaJobsPage.getJobItemsCount();
      
      // Verify that we have at least one job
      expect(jobCount).toBeGreaterThan(0);
      
      // Verify all jobs contain "Quality Assurance" in position
      await qaJobsPage.verifyAllJobsContainPosition(TestData.EXPECTED_POSITION_TEXT);
      
      // Verify all jobs contain "Quality Assurance" in department
      await qaJobsPage.verifyAllJobsContainDepartment(TestData.EXPECTED_DEPARTMENT_TEXT);
      
      // Verify all jobs contain "Istanbul, Turkey" in location
      await qaJobsPage.verifyAllJobsContainLocation(TestData.EXPECTED_LOCATION_TEXT);
    });

    // Test Step 5: Click the "View Role" button and check redirect to Lever Application form
    await test.step('Step 5: Click "View Role" button and verify redirect to Lever Application form', async () => {
      const newPage = await qaJobsPage.clickFirstViewRoleButton();
      await qaJobsPage.verifyRedirectToLeverApplication(newPage);
      await newPage.close();
    });
  });
});
