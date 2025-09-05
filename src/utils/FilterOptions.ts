/**
 * Filter options for job listings
 */

export enum LocationFilterOptions {
  ALL = 'All',
  BANGKOK_THAILAND = 'Bangkok, Thailand',
  BENGALURU = 'Bengaluru',
  BERLIN_GERMANY = 'Berlin, Germany',
  BOGOTA_COLOMBIA = 'Bogota, Colombia',
  CANADA = 'Canada',
  CHILE = 'Chile, Chile',
  HANOI_VIETNAM = 'Hanoi, Vietnam',
  HO_CHI_MINH_VIETNAM = 'Ho Chi Minh City, Vietnam',
  ISTANBUL = 'Istanbul',
  ISTANBUL_TURKIYE = 'Istanbul, Turkiye',
  JAKARTA_INDONESIA = 'Jakarta, Indonesia',
  KUALA_LUMPUR_MALAYSIA = 'Kuala Lumpur, Malaysia',
  LONDON_UK = 'London, United Kingdom',
  MEXICO_CITY = 'Mexico City, Mexico',
  PARIS_FRANCE = 'Paris, France',
  SAO_PAULO_BRAZIL = 'Sao Paulo, Brazil',
  SEOUL_SOUTH_KOREA = 'Seoul, South Korea',
  SINGAPORE = 'Singapore, Singapore',
  SYDNEY_AUSTRALIA = 'Sydney, Australia',
  TAIPEI_TAIWAN = 'Taipei, Taiwan',
  TURKEY = 'Turkey',
  UNITED_STATES = 'United States'
}

export enum DepartmentFilterOptions {
  ALL = 'All',
  BUSINESS_DEVELOPMENT = 'Business Development',
  CEO_EXECUTIVE_OFFICE = "CEO's Executive Office",
  CUSTOMER_EDUCATION = 'Customer Education',
  CUSTOMER_SUCCESS = 'Customer Success',
  DESIGN = 'Design',
  FINANCE_BUSINESS_SUPPORT = 'Finance & Business Support',
  HUMAN_RESOURCES = 'Human Resources',
  MARKETING_COMMUNICATIONS = 'Marketing and Communications',
  MARKETING_DESIGN = 'Marketing Design',
  MINDBEHIND = 'MindBehind',
  OPERATIONS = 'Operations',
  PRODUCT_MANAGEMENT = 'Product Management',
  SALES = 'Sales',
  SALES_OPERATIONS = 'Sales Operations',
  SOFTWARE_DEVELOPMENT = 'Software Development',
  QUALITY_ASSURANCE = 'Quality Assurance'
}

export class FilterOptions {
  /**
   * Get all location filter options
   */
  static getAllLocationOptions(): LocationFilterOptions[] {
    return Object.values(LocationFilterOptions);
  }

  /**
   * Get all department filter options
   */
  static getAllDepartmentOptions(): DepartmentFilterOptions[] {
    return Object.values(DepartmentFilterOptions);
  }

  /**
   * Check if location option is valid
   */
  static isValidLocationOption(option: string): boolean {
    return Object.values(LocationFilterOptions).includes(option as LocationFilterOptions);
  }

  /**
   * Check if department option is valid
   */
  static isValidDepartmentOption(option: string): boolean {
    return Object.values(DepartmentFilterOptions).includes(option as DepartmentFilterOptions);
  }
}
