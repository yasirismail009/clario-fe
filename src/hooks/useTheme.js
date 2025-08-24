import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import {
  selectTheme,
  selectThemeMode,
  selectIsDarkMode,
  selectThemePreferences,
  selectSystemPreferences,
  setThemeMode,
  toggleTheme,
  setAccessibilityPreference,
  updateSystemPreferences,
  applySystemTheme,
  THEME_MODES,
} from '../store/slices/themeSlice';

export const useTheme = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const themeMode = useAppSelector(selectThemeMode);
  const isDarkMode = useAppSelector(selectIsDarkMode);
  const preferences = useAppSelector(selectThemePreferences);
  const systemPreferences = useAppSelector(selectSystemPreferences);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all theme classes
    root.classList.remove('light', 'dark', 'high-contrast');
    
    // Add current theme class
    if (themeMode === THEME_MODES.AUTO) {
      // Auto mode - use system preference
      if (systemPreferences.prefersDark) {
        root.classList.add('dark');
      } else {
        root.classList.add('light');
      }
    } else {
      root.classList.add(themeMode);
    }

    // Apply accessibility preferences
    if (preferences.reducedMotion || systemPreferences.prefersReducedMotion) {
      root.classList.add('motion-reduce');
    } else {
      root.classList.remove('motion-reduce');
    }

    if (preferences.highContrast || systemPreferences.prefersHighContrast) {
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

    // Update data-theme attribute for CSS custom properties
    root.setAttribute('data-theme', themeMode);
    
  }, [themeMode, preferences, systemPreferences]);

  // Listen for system preference changes
  useEffect(() => {
    const mediaQueryDark = window.matchMedia('(prefers-color-scheme: dark)');
    const mediaQueryMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mediaQueryContrast = window.matchMedia('(prefers-contrast: high)');

    const handleDarkChange = (e) => {
      dispatch(updateSystemPreferences({ prefersDark: e.matches }));
      if (themeMode === THEME_MODES.AUTO) {
        dispatch(applySystemTheme());
      }
    };

    const handleMotionChange = (e) => {
      dispatch(updateSystemPreferences({ prefersReducedMotion: e.matches }));
    };

    const handleContrastChange = (e) => {
      dispatch(updateSystemPreferences({ prefersHighContrast: e.matches }));
    };

    // Set initial values
    dispatch(updateSystemPreferences({
      prefersDark: mediaQueryDark.matches,
      prefersReducedMotion: mediaQueryMotion.matches,
      prefersHighContrast: mediaQueryContrast.matches,
    }));

    // Add listeners
    mediaQueryDark.addEventListener('change', handleDarkChange);
    mediaQueryMotion.addEventListener('change', handleMotionChange);
    mediaQueryContrast.addEventListener('change', handleContrastChange);

    // Cleanup
    return () => {
      mediaQueryDark.removeEventListener('change', handleDarkChange);
      mediaQueryMotion.removeEventListener('change', handleMotionChange);
      mediaQueryContrast.removeEventListener('change', handleContrastChange);
    };
  }, [dispatch, themeMode]);

  const setTheme = (mode) => {
    dispatch(setThemeMode(mode));
  };

  const toggle = () => {
    dispatch(toggleTheme());
  };

  const setAccessibility = (key, value) => {
    dispatch(setAccessibilityPreference({ key, value }));
  };

  return {
    // Theme state
    theme,
    themeMode,
    isDarkMode,
    preferences,
    systemPreferences,
    
    // Theme actions
    setTheme,
    toggleTheme: toggle,
    setAccessibility,
    
    // Constants
    THEME_MODES,
  };
};
