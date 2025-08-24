import { THEME_MODES, COLOR_SCHEMES } from '../store/slices/themeSlice';

/**
 * Validate theme mode
 * @param {string} mode - Theme mode to validate
 * @returns {boolean} - True if valid
 */
export const isValidThemeMode = (mode) => {
  return Object.values(THEME_MODES).includes(mode);
};

/**
 * Validate color scheme
 * @param {string} scheme - Color scheme to validate
 * @returns {boolean} - True if valid
 */
export const isValidColorScheme = (scheme) => {
  return Object.values(COLOR_SCHEMES).includes(scheme);
};

/**
 * Get theme mode display name
 * @param {string} mode - Theme mode
 * @returns {string} - Display name
 */
export const getThemeModeDisplayName = (mode) => {
  const displayNames = {
    [THEME_MODES.LIGHT]: 'Light',
    [THEME_MODES.DARK]: 'Dark',
    [THEME_MODES.HIGH_CONTRAST]: 'High Contrast',
    [THEME_MODES.AUTO]: 'Auto',
  };
  return displayNames[mode] || mode;
};

/**
 * Check if system supports dark mode
 * @returns {boolean} - True if supported
 */
export const supportsDarkMode = () => {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};

/**
 * Check if system supports reduced motion
 * @returns {boolean} - True if supported
 */
export const supportsReducedMotion = () => {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Check if system supports high contrast
 * @returns {boolean} - True if supported
 */
export const supportsHighContrast = () => {
  return window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches;
};

/**
 * Get system theme preference
 * @returns {string} - 'light' or 'dark'
 */
export const getSystemThemePreference = () => {
  if (supportsDarkMode()) {
    return THEME_MODES.DARK;
  }
  return THEME_MODES.LIGHT;
};

/**
 * Apply theme classes to document
 * @param {string} mode - Theme mode
 * @param {Object} preferences - Accessibility preferences
 */
export const applyThemeToDocument = (mode, preferences = {}) => {
  const root = document.documentElement;
  
  // Remove all theme classes
  root.classList.remove('light', 'dark', 'high-contrast');
  
  // Add current theme class
  root.classList.add(mode);
  
  // Apply accessibility preferences
  if (preferences.reducedMotion) {
    root.classList.add('motion-reduce');
  } else {
    root.classList.remove('motion-reduce');
  }
  
  if (preferences.highContrast) {
    root.classList.add('high-contrast');
  }
  
  if (preferences.largeText) {
    root.classList.add('text-large');
  } else {
    root.classList.remove('text-large');
  }
  
  if (preferences.boldText) {
    root.classList.add('text-bold');
  } else {
    root.classList.remove('text-bold');
  }
  
  // Update data-theme attribute
  root.setAttribute('data-theme', mode);
};

/**
 * Test theme system functionality
 * @returns {Object} - Test results
 */
export const testThemeSystem = () => {
  const results = {
    isValid: true,
    errors: [],
    warnings: [],
  };
  
  // Test theme modes
  Object.values(THEME_MODES).forEach(mode => {
    if (!isValidThemeMode(mode)) {
      results.isValid = false;
      results.errors.push(`Invalid theme mode: ${mode}`);
    }
  });
  
  // Test color schemes
  Object.values(COLOR_SCHEMES).forEach(scheme => {
    if (!isValidColorScheme(scheme)) {
      results.isValid = false;
      results.errors.push(`Invalid color scheme: ${scheme}`);
    }
  });
  
  // Test browser support
  if (!window.matchMedia) {
    results.warnings.push('Media queries not supported - system preference detection disabled');
  }
  
  if (!window.localStorage) {
    results.warnings.push('localStorage not supported - theme persistence disabled');
  }
  
  return results;
};
