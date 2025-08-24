# Theme System Documentation

## Overview

This project implements a comprehensive theme system using Redux Toolkit with the following features:

- **Multiple Theme Modes**: Light, Dark, High Contrast, and Auto (system preference)
- **Accessibility Features**: Reduced motion, high contrast, large text, bold text
- **System Preference Detection**: Automatically detects and responds to system preferences
- **Persistent Storage**: Theme preferences are saved and restored across sessions
- **Smooth Transitions**: CSS transitions for theme changes

## Architecture

### Redux Store Structure

```javascript
{
  theme: {
    mode: 'light' | 'dark' | 'high-contrast' | 'auto',
    colorScheme: 'primary' | 'secondary' | 'neutral' | 'custom',
    customColors: {
      primary: '#6C5DD3',
      secondary: '#0074F2',
      accent: '#10B981'
    },
    preferences: {
      reducedMotion: false,
      highContrast: false,
      largeText: false,
      boldText: false
    },
    systemPreferences: {
      prefersDark: false,
      prefersReducedMotion: false,
      prefersHighContrast: false
    }
  }
}
```

### Key Files

- `src/store/slices/themeSlice.js` - Redux slice with actions and selectors
- `src/hooks/useTheme.js` - Custom hook for theme functionality
- `src/components/ThemeSwitcher.jsx` - Comprehensive theme settings UI
- `src/components/ThemeToggle.jsx` - Simple light/dark toggle
- `src/store/index.js` - Redux store configuration with persistence

## Usage

### Basic Theme Toggle

```jsx
import ThemeToggle from './components/ThemeToggle';

function MyComponent() {
  return <ThemeToggle />;
}
```

### Advanced Theme Settings

```jsx
import ThemeSwitcher from './components/ThemeSwitcher';

function MyComponent() {
  return <ThemeSwitcher />;
}
```

### Using the Theme Hook

```jsx
import { useTheme } from './hooks/useTheme';

function MyComponent() {
  const { 
    themeMode, 
    isDarkMode, 
    setTheme, 
    toggleTheme, 
    preferences,
    THEME_MODES 
  } = useTheme();

  return (
    <div>
      <p>Current theme: {themeMode}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme(THEME_MODES.AUTO)}>Auto Mode</button>
    </div>
  );
}
```

## Theme Modes

### Light Mode
- Default light theme
- Suitable for daytime use
- High contrast for readability

### Dark Mode
- Dark background with light text
- Reduces eye strain in low-light conditions
- Maintains accessibility standards

### High Contrast Mode
- Maximum contrast between elements
- Ideal for users with visual impairments
- Overrides other color schemes

### Auto Mode
- Follows system preference
- Automatically switches between light/dark
- Respects user's OS settings

## Accessibility Features

### Reduced Motion
- Disables animations and transitions
- Respects `prefers-reduced-motion` system preference
- Applied via CSS classes

### High Contrast
- Increases color contrast
- Respects `prefers-contrast: high` system preference
- Can be manually enabled

### Large Text
- Increases font sizes across the application
- Improves readability for users with visual impairments
- Applied via CSS classes

### Bold Text
- Makes text bolder throughout the application
- Improves text visibility
- Applied via CSS classes

## CSS Classes

The theme system applies the following CSS classes to the document root:

- `light` / `dark` / `high-contrast` - Theme mode classes
- `motion-reduce` - Reduces animations
- `text-large` - Increases text size
- `text-bold` - Makes text bolder
- `data-theme` attribute - For CSS custom properties

## System Integration

### Media Query Listeners
The theme system automatically listens for:
- `prefers-color-scheme: dark` - System dark mode preference
- `prefers-reduced-motion: reduce` - System motion preference
- `prefers-contrast: high` - System contrast preference

### Persistence
Theme preferences are automatically saved to localStorage and restored on page load using Redux Persist.

## Customization

### Adding New Theme Modes
1. Add the mode to `THEME_MODES` in `themeSlice.js`
2. Update the theme application logic in `useTheme.js`
3. Add corresponding CSS classes

### Adding New Accessibility Features
1. Add the preference to the initial state in `themeSlice.js`
2. Create an action in the slice
3. Update the `useTheme.js` hook to apply the feature
4. Add corresponding CSS classes

### Custom Color Schemes
The system supports custom color schemes through the `customColors` object and `COLOR_SCHEMES` enum.

## Best Practices

1. **Always use the `useTheme` hook** instead of directly accessing Redux state
2. **Test with accessibility features enabled** to ensure usability
3. **Respect system preferences** by default
4. **Provide fallbacks** for when theme features are not available
5. **Use semantic color names** in CSS for better maintainability

## Browser Support

The theme system requires:
- ES6+ support
- CSS custom properties support
- Media query support
- localStorage support

For older browsers, consider providing fallback themes or polyfills.
