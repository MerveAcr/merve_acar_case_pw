import { Page, Locator, expect } from '@playwright/test';
import { TestData } from '../utils/TestData';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   * @param locator - The locator to wait for
   * @param timeout - Timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout: number = TestData.DEFAULT_TIMEOUT): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Click on an element with verification
   * @param locator - The locator to click
   * @param elementName - Name of the element for reporting
   */
  async clickElement(locator: Locator, elementName: string): Promise<void> {
    try {
      await this.waitForElement(locator);
      await locator.click();
      await this.page.waitForLoadState('networkidle');
    } catch (error) {
      throw new Error(`Failed to click element '${elementName}': ${error}`);
    }
  }

  /**
   * Verify element is visible
   * @param locator - The locator to verify
   * @param elementName - Name of the element for reporting
   */
  async verifyElementVisible(locator: Locator, elementName: string): Promise<void> {
    try {
      await expect(locator).toBeVisible({ timeout: TestData.DEFAULT_TIMEOUT });
    } catch (error) {
      throw new Error(`Element '${elementName}' is not visible: ${error}`);
    }
  }

  /**
   * Verify element contains text
   * @param locator - The locator to verify
   * @param expectedText - Expected text content
   * @param elementName - Name of the element for reporting
   */
  async verifyElementText(locator: Locator, expectedText: string, elementName: string): Promise<void> {
    try {
      await expect(locator).toContainText(expectedText);
    } catch (error) {
      throw new Error(`Element '${elementName}' does not contain expected text '${expectedText}': ${error}`);
    }
  }

  /**
   * Get text content from element
   * @param locator - The locator to get text from
   * @param elementName - Name of the element for reporting
   */
  async getElementText(locator: Locator, elementName: string): Promise<string> {
    try {
      await this.waitForElement(locator);
      return await locator.textContent() || '';
    } catch (error) {
      throw new Error(`Failed to get text from element '${elementName}': ${error}`);
    }
  }

  /**
   * Select option from dropdown
   * @param dropdownLocator - The dropdown locator
   * @param optionValue - The option value to select
   * @param dropdownName - Name of the dropdown for reporting
   */
  async selectDropdownOption(dropdownLocator: Locator, optionValue: string, dropdownName: string): Promise<void> {
    await this.waitForElement(dropdownLocator);
    await dropdownLocator.selectOption(optionValue);
    // Wait for the selection to be applied
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Verify page title
   * @param expectedTitle - Expected page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  /**
   * Verify current URL
   * @param expectedUrl - Expected URL pattern
   */
  async verifyCurrentUrl(expectedUrl: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Wait for element to be stable (not moving)
   * @param locator - Element locator
   * @param timeout - Timeout in milliseconds
   */
  async waitForElementStable(locator: Locator, timeout: number = 5000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    // Additional wait to ensure element is stable
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  /**
   * Check if element exists without throwing error
   * @param locator - Element locator
   * @param timeout - Timeout in milliseconds
   */
  async elementExists(locator: Locator, timeout: number = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get element count safely
   * @param locator - Element locator
   */
  async getElementCount(locator: Locator): Promise<number> {
    try {
      return await locator.count();
    } catch {
      return 0;
    }
  }

  /**
   * Wait for network to be idle
   * @param timeout - Timeout in milliseconds
   */
  async waitForNetworkIdle(timeout: number = 10000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }
}
