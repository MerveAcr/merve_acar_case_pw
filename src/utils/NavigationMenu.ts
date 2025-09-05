/**
 * Navigation Menu Constants and Enums
 * 
 * This file contains all navigation menu items and their sub-options
 * to prevent typos and ensure consistency across the test framework.
 * 
 * Based on the actual navigation structure from https://useinsider.com/
 */

/**
 * Main Navigation Menu Items
 */
export enum MainMenuItems {
  COMPANY = 'Company',
  PLATFORM = 'Platform', 
  SOLUTIONS = 'Solutions',
  CUSTOMERS = 'Customers',
  RESOURCES = 'Resources'
}

/**
 * Company Menu Sub-Items
 */
export enum CompanySubMenuItems {
  ABOUT_US = 'About Us',
  NEWSROOM = 'Newsroom',
  PARTNERSHIPS = 'Partnerships',
  TECHNOLOGY_PARTNERS = 'Technology Partners',
  SOLUTION_PARTNERS = 'Solution Partners',
  INTEGRATIONS = 'Integrations',
  CAREERS = 'Careers',
  CONTACT_US = 'Contact Us'
}

/**
 * Platform Menu Sub-Items
 */
export enum PlatformSubMenuItems {
  PLATFORM_OVERVIEW = 'Platform Overview',
  CAPABILITIES = 'Capabilities',
  SIRIUS_AI = 'Sirius AI™',
  CUSTOMER_DATA_MANAGEMENT = 'Customer Data Management',
  CUSTOMER_PROFILES = '360° Customer Profiles',
  PREDICT_BEHAVIOR = 'Predict Behavior',
  AUDIENCE_SEGMENTATION = 'Audience Segmentation',
  INTEGRATIONS_PLATFORM = 'Integrations',
  PERSONALIZATION = 'Personalization',
  RECOMMENDATIONS = 'Recommendations',
  VISUAL_PRODUCT_DISCOVERY = 'Visual Product Discovery',
  PRE_BUILT_TEMPLATES = 'Pre-Built Templates',
  SITE_SEARCH = 'Site Search',
  AB_TESTING = 'A/B Testing',
  JOURNEY_ORCHESTRATION = 'Journey Orchestration',
  INSIGHTS_ANALYTICS = 'Insights and Analytics',
  BEHAVIORAL_ANALYTICS = 'Behavioral Analytics',
  CHANNELS = 'Channels',
  WEB = 'Web',
  EMAIL = 'Email',
  SITE_SEARCH_CHANNEL = 'Site Search',
  CONVERSATIONAL_CX = 'Conversational CX',
  WHATSAPP = 'WhatsApp',
  WEB_PUSH = 'Web Push',
  APP = 'App',
  INSTORY = 'InStory',
  SMS = 'SMS',
  AGENT_ONE = 'Agent One™'
}

/**
 * Solutions Menu Sub-Items
 */
export enum SolutionsSubMenuItems {
  USE_CASES = 'Use Cases',
  OPTIMIZE_CUSTOMER_ACQUISITION = 'Optimize Customer Acquisition',
  TARGET_RIGHT_AUDIENCE = 'Target the right audience to generate more leads',
  INCREASE_CUSTOMER_ENGAGEMENT = 'Increase Customer Engagement',
  ENGAGE_CUSTOMERS = 'Engage customers with seamless on-site experiences',
  REDUCE_CUSTOMER_CHURN = 'Reduce Customer Churn',
  IMPROVE_CUSTOMER_LOYALTY = 'Improve customer loyalty by delivering relevant, timely experiences',
  INDUSTRIES = 'Industries',
  RETAIL_ECOMMERCE = 'Retail & Ecommerce',
  BEAUTY_COSMETICS = 'Beauty & Cosmetics',
  AUTOMOTIVE = 'Automotive',
  FINANCIAL_SERVICES = 'Financial Services',
  TRAVEL_HOSPITALITY = 'Travel & Hospitality',
  TELECOMMUNICATIONS = 'Telecommunications'
}

/**
 * Customers Menu Sub-Items
 */
export enum CustomersSubMenuItems {
  SUCCESS_STORIES = 'Success Stories',
  CASE_STUDIES = 'Case Studies',
  TESTIMONIALS = 'Testimonials'
}

/**
 * Resources Menu Sub-Items
 */
export enum ResourcesSubMenuItems {
  INTERACTIVE_TOOLS = 'Interactive Tools',
  TAKE_PLATFORM_TOUR = 'Take a Platform Tour',
  EXPLORE_INSIDER = 'Explore Insider for yourself',
  CDP_EXPLORER = 'CDP Explorer',
  LEARN_CUSTOMER_DATA = 'Learn how to put your customer data into action',
  WHATSAPP_EXPLORER = 'WhatsApp Explorer',
  DISCOVER_WHATSAPP = 'Discover the power of WhatsApp for business',
  SMS_TEMPLATES_LIBRARY = 'SMS Templates Library',
  SMS_TEMPLATES = '60+ templates for seamless SMS marketing',
  PRODUCTIVITY_CALCULATOR = 'Productivity Calculator',
  UNDERSTAND_SIRIUS_AI = 'Understand what you could gain from Sirius AI™',
  OTHER_RESOURCES = 'Other Resources',
  CASE_STUDIES = 'Case Studies',
  BLOG = 'Blog',
  EBOOKS_GUIDES = 'Ebooks & Guides',
  GLOSSARY = 'Glossary'
}

/**
 * Static class containing all navigation menu items and their sub-items
 * for easy access and type safety
 */
export class NavigationMenu {
  // Main menu items
  static readonly MAIN_MENU_ITEMS = MainMenuItems;
  
  // Company sub-menu items
  static readonly COMPANY_SUB_MENU_ITEMS = CompanySubMenuItems;
  
  // Platform sub-menu items
  static readonly PLATFORM_SUB_MENU_ITEMS = PlatformSubMenuItems;
  
  // Solutions sub-menu items
  static readonly SOLUTIONS_SUB_MENU_ITEMS = SolutionsSubMenuItems;
  
  // Customers sub-menu items
  static readonly CUSTOMERS_SUB_MENU_ITEMS = CustomersSubMenuItems;
  
  // Resources sub-menu items
  static readonly RESOURCES_SUB_MENU_ITEMS = ResourcesSubMenuItems;

  /**
   * Get all main menu items as an array
   */
  static getAllMainMenuItems(): string[] {
    return Object.values(MainMenuItems);
  }

  /**
   * Get all company sub-menu items as an array
   */
  static getAllCompanySubMenuItems(): string[] {
    return Object.values(CompanySubMenuItems);
  }

  /**
   * Get all platform sub-menu items as an array
   */
  static getAllPlatformSubMenuItems(): string[] {
    return Object.values(PlatformSubMenuItems);
  }

  /**
   * Get all solutions sub-menu items as an array
   */
  static getAllSolutionsSubMenuItems(): string[] {
    return Object.values(SolutionsSubMenuItems);
  }

  /**
   * Get all customers sub-menu items as an array
   */
  static getAllCustomersSubMenuItems(): string[] {
    return Object.values(CustomersSubMenuItems);
  }

  /**
   * Get all resources sub-menu items as an array
   */
  static getAllResourcesSubMenuItems(): string[] {
    return Object.values(ResourcesSubMenuItems);
  }

  /**
   * Get sub-menu items for a specific main menu
   */
  static getSubMenuItems(mainMenuItem: MainMenuItems): string[] {
    switch (mainMenuItem) {
      case MainMenuItems.COMPANY:
        return this.getAllCompanySubMenuItems();
      case MainMenuItems.PLATFORM:
        return this.getAllPlatformSubMenuItems();
      case MainMenuItems.SOLUTIONS:
        return this.getAllSolutionsSubMenuItems();
      case MainMenuItems.CUSTOMERS:
        return this.getAllCustomersSubMenuItems();
      case MainMenuItems.RESOURCES:
        return this.getAllResourcesSubMenuItems();
      default:
        return [];
    }
  }

  /**
   * Validate if a main menu item exists
   */
  static isValidMainMenuItem(item: string): boolean {
    return Object.values(MainMenuItems).includes(item as MainMenuItems);
  }

  /**
   * Validate if a company sub-menu item exists
   */
  static isValidCompanySubMenuItem(item: string): boolean {
    return Object.values(CompanySubMenuItems).includes(item as CompanySubMenuItems);
  }

  /**
   * Validate if a platform sub-menu item exists
   */
  static isValidPlatformSubMenuItem(item: string): boolean {
    return Object.values(PlatformSubMenuItems).includes(item as PlatformSubMenuItems);
  }

  /**
   * Validate if a solutions sub-menu item exists
   */
  static isValidSolutionsSubMenuItem(item: string): boolean {
    return Object.values(SolutionsSubMenuItems).includes(item as SolutionsSubMenuItems);
  }

  /**
   * Validate if a customers sub-menu item exists
   */
  static isValidCustomersSubMenuItem(item: string): boolean {
    return Object.values(CustomersSubMenuItems).includes(item as CustomersSubMenuItems);
  }

  /**
   * Validate if a resources sub-menu item exists
   */
  static isValidResourcesSubMenuItem(item: string): boolean {
    return Object.values(ResourcesSubMenuItems).includes(item as ResourcesSubMenuItems);
  }

  /**
   * Validate if a sub-menu item exists for a specific main menu
   */
  static isValidSubMenuItem(mainMenuItem: MainMenuItems, subMenuItem: string): boolean {
    switch (mainMenuItem) {
      case MainMenuItems.COMPANY:
        return this.isValidCompanySubMenuItem(subMenuItem);
      case MainMenuItems.PLATFORM:
        return this.isValidPlatformSubMenuItem(subMenuItem);
      case MainMenuItems.SOLUTIONS:
        return this.isValidSolutionsSubMenuItem(subMenuItem);
      case MainMenuItems.CUSTOMERS:
        return this.isValidCustomersSubMenuItem(subMenuItem);
      case MainMenuItems.RESOURCES:
        return this.isValidResourcesSubMenuItem(subMenuItem);
      default:
        return false;
    }
  }
}

/**
 * Type definitions for better TypeScript support
 */
export type MainMenuItemType = keyof typeof MainMenuItems;
export type CompanySubMenuItemType = keyof typeof CompanySubMenuItems;
export type PlatformSubMenuItemType = keyof typeof PlatformSubMenuItems;
export type SolutionsSubMenuItemType = keyof typeof SolutionsSubMenuItems;
export type CustomersSubMenuItemType = keyof typeof CustomersSubMenuItems;
export type ResourcesSubMenuItemType = keyof typeof ResourcesSubMenuItems;
