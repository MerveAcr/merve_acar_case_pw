import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { GlobalNavigationPage } from './GlobalNavigationPage';
import { LocationFilterOptions, DepartmentFilterOptions } from '../utils/FilterOptions';

export class QAJobsPage extends BasePage {
  // Filter elements
  private readonly locationFilter: Locator;
  private readonly departmentFilter: Locator;
  private readonly viewRoleButton: Locator;

  // Job listing elements
  private readonly jobsList: Locator;
  private readonly jobItems: Locator;
  private readonly jobPosition: Locator;
  private readonly jobDepartment: Locator;
  private readonly jobLocation: Locator;

  
  // Global navigation (shared across all pages)
  public readonly globalNavigation: GlobalNavigationPage;

  constructor(page: Page) {
    super(page);
    
    // Initialize filter locators with optimized selectors
    this.locationFilter = page.locator('#filter-by-location');
    this.departmentFilter = page.locator('#filter-by-department');
 

    // Initialize job listing locators
    this.jobsList = page.locator('#jobs-list');
    this.jobItems = page.locator('#jobs-list .position-list-item');
    this.jobPosition = page.locator('#jobs-list .position-list-item .position-title');
    this.jobDepartment = page.locator('#jobs-list .position-list-item .position-department');
    this.jobLocation = page.locator('#jobs-list .position-list-item .position-location');
    this.viewRoleButton = page.locator('//a[normalize-space()="View Role"]')
    
    // Initialize global navigation
    this.globalNavigation = new GlobalNavigationPage(page);
  }

  /**
   * Verify QA jobs page is opened
   */
  async verifyQAJobsPageOpened(): Promise<void> {
    await this.verifyCurrentUrl('careers/open-positions/?department=qualityassurance');
  }

  /**
   * Filter jobs by location
   * @param location - Location to filter by (using enum for type safety)
   */
  async filterByLocation(location: LocationFilterOptions): Promise<void> {
    await this.selectDropdownOption(this.locationFilter, location, 'Location filter');
  }

  /**
   * Filter jobs by department
   * @param department - Department to filter by (using enum for type safety)
   */
  async filterByDepartment(department: DepartmentFilterOptions): Promise<void> {
    await this.selectDropdownOption(this.departmentFilter, department, 'Department filter');
  }

  /**
   * Filter jobs by location and department
   * @param location - Location to filter by (using enum for type safety)
   * @param department - Department to filter by (using enum for type safety)
   */
  async filterJobs(location: LocationFilterOptions, department: DepartmentFilterOptions): Promise<void> {
    await this.filterByLocation(location);
    await this.page.waitForTimeout(3000);
    await this.filterByDepartment(department);
    await this.page.waitForTimeout(3000);
   
    // Wait for both filters to be applied and results to stabilize
    await this.waitForElement(this.jobsList);
  }

  /**
   * Verify jobs list is present
   */
  async verifyJobsListPresent(): Promise<void> {
    await this.verifyElementVisible(this.jobsList, 'Jobs list');
  }

  /**
   * Get count of job items
   */
  async getJobItemsCount(): Promise<number> {
    await this.waitForElement(this.jobItems.first());
    return this.jobItems.count();
  }

  /**
   * Verify all jobs contain specified position
   * @param expectedPosition - Expected position text
   */
  async verifyAllJobsContainPosition(expectedPosition: string): Promise<void> {
    const jobCount = await this.getJobItemsCount();
    
    for (let i = 0; i < jobCount; i++) {
      const positionElement = this.jobPosition.nth(i);
      await this.verifyElementText(positionElement, expectedPosition, `Job position ${i + 1}`);
    }
  }

  /**
   * Verify all jobs contain specified department
   * @param expectedDepartment - Expected department text
   */
  async verifyAllJobsContainDepartment(expectedDepartment: string): Promise<void> {
    const jobCount = await this.getJobItemsCount();
    
    for (let i = 0; i < jobCount; i++) {
      const departmentElement = this.jobDepartment.nth(i);
      await this.verifyElementText(departmentElement, expectedDepartment, `Job department ${i + 1}`);
    }
  }

  /**
   * Verify all jobs contain specified location
   * @param expectedLocation - Expected location text
   */
  async verifyAllJobsContainLocation(expectedLocation: string): Promise<void> {
    const jobCount = await this.getJobItemsCount();
    
    for (let i = 0; i < jobCount; i++) {
      const locationElement = this.jobLocation.nth(i);
      await this.verifyElementText(locationElement, expectedLocation, `Job location ${i + 1}`);
    }
  }

  /**
   * Click on first "View Role" button and handle new tab
   */
  async clickFirstViewRoleButton(): Promise<Page> {
    // Wait for the new tab to open
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.clickElement(this.viewRoleButton.first(), 'First View Role button')
    ]);
    
    // Wait for the new page to load
    await newPage.waitForLoadState('networkidle');
    
    return newPage;
  }

  /**
   * Verify redirect to Lever application form
   * @param page - The page to verify (should be the new tab)
   */
  async verifyRedirectToLeverApplication(page: Page): Promise<void> {
    await expect(page).toHaveURL(/jobs\.lever\.co\/useinsider/);
  }


}