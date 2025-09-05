import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestData } from '../utils/TestData';
import { GlobalNavigationPage } from './GlobalNavigationPage';

/**
 * Home Page Object
 * 
 * This class handles all functionality specific to the Insider home page.
 * For navigation functionality, it uses the GlobalNavigationPage object.
 */
export class HomePage extends BasePage {
  // Home page specific elements
  private readonly heroSection: Locator;
  private readonly mainContent: Locator;
  private readonly ctaButtons: Locator;
  
  // Global navigation (shared across all pages)
  public readonly globalNavigation: GlobalNavigationPage;

  constructor(page: Page) {
    super(page);
    
    // Initialize home page specific locators
    this.heroSection = page.locator('div#desktop_hero_24');
    this.mainContent = page.locator('div#home_logo_reel');
    this.ctaButtons = page.locator('div#desktop_hero_24 .home_cta_container');
    
    // Initialize global navigation
    this.globalNavigation = new GlobalNavigationPage(page);
  }

  // ==================== NAVIGATION METHODS ====================

  /**
   * Navigate to Insider home page
   */
  async navigateToHomePage(): Promise<void> {
    await this.navigateTo(TestData.HOME_PAGE_URL);
  }

  // ==================== VERIFICATION METHODS ====================

  /**
   * Verify that Insider home page is opened
   */
  async verifyHomePageOpened(): Promise<void> {
    await this.verifyCurrentUrl(/useinsider\.com/);
    await this.verifyElementVisible(this.globalNavigation['insiderLogo'], 'Insider logo');
    await this.verifyElementVisible(this.globalNavigation['navigationBar'], 'Navigation bar');
  }

  /**
   * Verify hero section is present
   */
  async verifyHeroSectionPresent(): Promise<void> {
    await this.verifyElementVisible(this.heroSection, 'Hero section');
  }

  /**
   * Verify main content is present
   */
  async verifyMainContentPresent(): Promise<void> {
    await this.verifyElementVisible(this.mainContent, 'Main content');
  }

  /**
   * Verify CTA buttons are present
   */
  async verifyCTAButtonsPresent(): Promise<void> {
    await this.verifyElementVisible(this.ctaButtons, 'CTA buttons');
  }

  /**
   * Verify all home page elements are present
   */
  async verifyAllHomePageElementsPresent(): Promise<void> {
    await this.verifyHomePageOpened();
    await this.verifyHeroSectionPresent();
    await this.verifyMainContentPresent();
    await this.verifyCTAButtonsPresent();
  }

  // ==================== CONVENIENCE METHODS ====================

  /**
   * Verify home page specific elements are present
   */
  async verifyHomePageElementsPresent(): Promise<void> {
    await this.verifyHeroSectionPresent();
    await this.verifyMainContentPresent();
    await this.verifyCTAButtonsPresent();
  }
}