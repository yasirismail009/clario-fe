import { useTheme } from '../hooks/useTheme';
import ThemeToggle from './ThemeToggle';
import ThemeSwitcher from './ThemeSwitcher';

const ThemeDemo = () => {
  const { 
    themeMode, 
    isDarkMode, 
    setTheme, 
    toggleTheme, 
    preferences,
    systemPreferences,
    THEME_MODES 
  } = useTheme();

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Theme System Demo
      </h2>
      
      {/* Current Theme Info */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Current Theme Status
        </h3>
        <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <p><strong>Theme Mode:</strong> {themeMode}</p>
          <p><strong>Is Dark Mode:</strong> {isDarkMode ? 'Yes' : 'No'}</p>
          <p><strong>System Prefers Dark:</strong> {systemPreferences.prefersDark ? 'Yes' : 'No'}</p>
          <p><strong>System Prefers Reduced Motion:</strong> {systemPreferences.prefersReducedMotion ? 'Yes' : 'No'}</p>
          <p><strong>System Prefers High Contrast:</strong> {systemPreferences.prefersHighContrast ? 'Yes' : 'No'}</p>
        </div>
      </div>

      {/* Accessibility Preferences */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Accessibility Preferences
        </h3>
        <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <p><strong>Reduced Motion:</strong> {preferences.reducedMotion ? 'Enabled' : 'Disabled'}</p>
          <p><strong>High Contrast:</strong> {preferences.highContrast ? 'Enabled' : 'Disabled'}</p>
          <p><strong>Large Text:</strong> {preferences.largeText ? 'Enabled' : 'Disabled'}</p>
          <p><strong>Bold Text:</strong> {preferences.boldText ? 'Enabled' : 'Disabled'}</p>
        </div>
      </div>

      {/* Theme Controls */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Theme Controls
        </h3>
        <div className="flex flex-wrap gap-3">
          <ThemeToggle />
          <ThemeSwitcher />
          <button
            onClick={() => setTheme(THEME_MODES.LIGHT)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Light Mode
          </button>
          <button
            onClick={() => setTheme(THEME_MODES.DARK)}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
          >
            Dark Mode
          </button>
          <button
            onClick={() => setTheme(THEME_MODES.AUTO)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Auto Mode
          </button>
        </div>
      </div>

      {/* Sample Content */}
      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
        <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
          Sample Content
        </h4>
        <p className="text-blue-800 dark:text-blue-200">
          This is sample content to demonstrate how the theme system affects text and background colors.
          The theme system provides consistent styling across all components.
        </p>
        <div className="mt-3 flex gap-2">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded text-sm">
            Tag 1
          </span>
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded text-sm">
            Tag 2
          </span>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemo;
