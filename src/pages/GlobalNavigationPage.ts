import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { 
  MainMenuItems, 
  CompanySubMenuItems
} from '../utils/NavigationMenu';

/**
 * Global Navigation Page Object
 * 
 * This class handles all navigation bar functionality that appears across all pages.
 * It contains methods for interacting with the main navigation menu and its sub-menus.
 */
export class GlobalNavigationPage extends BasePage {
  // Navigation elements
  private readonly navigationBar: Locator;
  private readonly insiderLogo: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators with optimized selectors
    this.navigationBar = page.locator('nav#navigation');
    this.insiderLogo = page.locator('nav .navbar-brand');
  }

  /**
   * Get navigation menu item locator by text
   * @param menuText - The text of the menu item to find
   * @returns Locator for the menu item
   */
  private getNavigationMenuItem(menuText: string): Locator {
    return this.page.locator(`//*[@id="navbarNavDropdown"]//a[normalize-space()="${menuText}"]`);
  }

  /**
   * Get dropdown option locator by text
   * @param optionText - The text of the dropdown option to find
   * @returns Locator for the dropdown option
   */
  private getDropdownOption(optionText: string): Locator {
    return this.page.locator(`//*[@id="navbarNavDropdown"]//a[normalize-space()="${optionText}"]`);
  }

  // ==================== VERIFICATION METHODS ====================

  /**
   * Verify navigation bar is present
   */
  async verifyNavigationBarPresent(): Promise<void> {
    await this.verifyElementVisible(this.navigationBar, 'Navigation bar');
  }

  /**
   * Verify Insider logo is present
   */
  async verifyInsiderLogoPresent(): Promise<void> {
    await this.verifyElementVisible(this.insiderLogo, 'Insider logo');
  }

  /**
   * Verify a navigation menu item is present
   * @param menuText - The text of the menu item to verify
   */
  async verifyMenuPresent(menuText: string): Promise<void> {
    const menuItem = this.getNavigationMenuItem(menuText);
    await this.verifyElementVisible(menuItem, `${menuText} menu`);
  }

  /**
   * Type-safe method to verify a main menu item is present
   * @param menuItem - The main menu item enum value
   */
  async verifyMainMenuPresent(menuItem: MainMenuItems): Promise<void> {
    await this.verifyMenuPresent(menuItem);
  }

  // ==================== INTERACTION METHODS ====================

  /**
   * Hover over a navigation menu item
   * @param menuText - The text of the menu item to hover over
   */
  async hoverOverMenu(menuText: string): Promise<void> {
    const menuItem = this.getNavigationMenuItem(menuText);
    await this.waitForElement(menuItem);
    await menuItem.hover();
    await this.page.waitForTimeout(1000); // Wait for dropdown to appear
  }

  /**
   * Click on a dropdown option
   * @param optionText - The text of the dropdown option to click
   */
  async clickDropdownOption(optionText: string): Promise<void> {
    const option = this.getDropdownOption(optionText);
    await this.clickElement(option, `${optionText} option`);
  }

  // ==================== NAVIGATION METHODS ====================

  /**
   * Navigate to a page via menu dropdown
   * @param menuText - The text of the parent menu item
   * @param optionText - The text of the dropdown option to click
   */
  async navigateViaMenu(menuText: string, optionText: string): Promise<void> {
    await this.hoverOverMenu(menuText);
    await this.clickDropdownOption(optionText);
  }

  /**
   * Type-safe method to navigate via Company menu
   * @param subMenuItem - The company sub-menu item enum value
   */
  async navigateViaCompanyMenu(subMenuItem: CompanySubMenuItems): Promise<void> {
    await this.navigateViaMenu(MainMenuItems.COMPANY, subMenuItem);
  }

  // ==================== CONVENIENCE METHODS ====================

  /**
   * Navigate to Careers page via Company menu (convenience method)
   */
  async navigateToCareersViaCompanyMenu(): Promise<void> {
    await this.navigateViaCompanyMenu(CompanySubMenuItems.CAREERS);
  }
}