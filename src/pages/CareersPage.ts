import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestData } from '../utils/TestData';
import { GlobalNavigationPage } from './GlobalNavigationPage';

export class CareersPage extends BasePage {
  // Page elements
  private readonly locationsBlock: Locator;
  private readonly teamsBlock: Locator;
  private readonly lifeAtInsiderBlock: Locator;
  
  // Global navigation (shared across all pages)
  public readonly globalNavigation: GlobalNavigationPage;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators with optimized selectors
    this.locationsBlock = page.locator('section#career-our-location');
    this.teamsBlock = page.locator('section#career-find-our-calling');
    this.lifeAtInsiderBlock = page.locator('//section//h2[normalize-space()="Life at Insider"]');
    
    // Initialize global navigation
    this.globalNavigation = new GlobalNavigationPage(page);
  }

  /**
   * Navigate to Careers page
   */
  async navigateToCareersPage(): Promise<void> {
    await this.navigateTo(TestData.CAREERS_PAGE_URL);
  }

  /**
   * Verify Careers page is opened
   */
  async verifyCareersPageOpened(): Promise<void> {
    await this.verifyCurrentUrl(/careers/);
  }

  /**
   * Verify Locations block is present and visible
   */
  async verifyLocationsBlockPresent(): Promise<void> {
    await this.verifyElementVisible(this.locationsBlock, 'Locations block');
  }

  /**
   * Verify Teams block is present and visible
   */
  async verifyTeamsBlockPresent(): Promise<void> {
    await this.verifyElementVisible(this.teamsBlock, 'Teams block');
  }

  /**
   * Verify Life at Insider block is present and visible
   */
  async verifyLifeAtInsiderBlockPresent(): Promise<void> {
    await this.verifyElementVisible(this.lifeAtInsiderBlock, 'Life at Insider block');
  }

  /**
   * Verify all required blocks are present on Careers page
   */
  async verifyAllCareerBlocksPresent(): Promise<void> {
    await this.verifyLocationsBlockPresent();
    await this.verifyTeamsBlockPresent();
    await this.verifyLifeAtInsiderBlockPresent();
  }

  /**
   * Get text content from Locations block
   */
  async getLocationsBlockText(): Promise<string> {
    return await this.getElementText(this.locationsBlock, 'Locations block');
  }

  /**
   * Get text content from Teams block
   */
  async getTeamsBlockText(): Promise<string> {
    return await this.getElementText(this.teamsBlock, 'Teams block');
  }

  /**
   * Get text content from Life at Insider block
   */
  async getLifeAtInsiderBlockText(): Promise<string> {
    return await this.getElementText(this.lifeAtInsiderBlock, 'Life at Insider block');
  }
}