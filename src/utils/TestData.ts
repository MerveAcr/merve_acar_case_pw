import { MainMenuItems, CompanySubMenuItems } from './NavigationMenu';
import { LocationFilterOptions, DepartmentFilterOptions } from './FilterOptions';

/**
 * Test data constants for Insider automation tests
 */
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
