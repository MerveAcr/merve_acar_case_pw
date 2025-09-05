import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestData } from '../utils/TestData';
import { GlobalNavigationPage } from './GlobalNavigationPage';

export class QualityAssurancePage extends BasePage {
  // Page elements
  private readonly seeAllQAJobsButton: Locator;
  
  // Global navigation (shared across all pages)
  public readonly globalNavigation: GlobalNavigationPage;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators with optimized selectors
    this.seeAllQAJobsButton = page.locator('//a[normalize-space()="See all QA jobs"]');
    
    // Initialize global navigation
    this.globalNavigation = new GlobalNavigationPage(page);
  }

  /**
   * Navigate to Quality Assurance page
   */
  async navigateToQualityAssurancePage(): Promise<void> {
    await this.navigateTo(TestData.QA_JOBS_PAGE_URL);
  }

  /**
   * Verify that Quality Assurance page is opened
   */
  async verifyQualityAssurancePageOpened(): Promise<void> {
    await this.verifyCurrentUrl('/careers/quality-assurance/');
  }

  /**
   * Click on "See all QA jobs" button
   */
  async clickSeeAllQAJobsButton(): Promise<void> {
    await this.clickElement(this.seeAllQAJobsButton, 'See all QA jobs button');
  }

}
