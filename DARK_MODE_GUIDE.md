# Dark Mode Guide

## Overview

The application now supports dark mode with a theme toggle button that allows users to switch between light mode, dark mode, and system preference.

## Features

- **Light Mode**: Traditional bright interface
- **Dark Mode**: Dark background with light text for reduced eye strain
- **System Mode**: Automatically matches the user's operating system preference
- **Persistent**: Theme preference is saved in localStorage and persists across sessions

## How to Use

### For Users

1. **Public Site**: Look for the theme toggle button (sun/moon icon) in the top navigation bar
2. **Admin Dashboard**: Theme toggle is located in the top-right corner of the admin header
3. Click the button to open a dropdown menu with three options:
   - **Light**: Switch to light mode
   - **Dark**: Switch to dark mode
   - **System**: Use your device's theme preference

### Theme Toggle Button

The button displays:

- A **sun icon** in light mode
- A **moon icon** in dark mode
- Icons animate smoothly when switching themes

## Technical Implementation

### Packages Used

- `next-themes`: Theme management for Next.js (v0.2.1 or later)
- `@radix-ui/react-dropdown-menu`: Accessible dropdown menu component

### Files Created/Modified

1. **New Components**:
   - `components/ThemeProvider.tsx`: Wrapper for next-themes provider
   - `components/ThemeToggle.tsx`: Theme toggle button with dropdown
   - `components/ui/dropdown-menu.tsx`: Radix UI dropdown menu component

2. **Modified Files**:
   - `app/layout.tsx`: Added ThemeProvider wrapper
   - `app/(marketing)/layout.tsx`: Added ThemeToggle to public navbar
   - `app/admin/layout.tsx`: Added ThemeToggle to admin header
   - `styles/globals.css`: Added dark mode CSS variables
   - `tailwind.config.ts`: Already configured with `darkMode: ["class"]`

### CSS Variables

The theme system uses CSS custom properties defined in `styles/globals.css`:

**Light Mode** (`:root`):

- Background: White
- Foreground: Dark blue
- Primary: Blue (#3B82F6)
- Muted: Light gray

**Dark Mode** (`.dark`):

- Background: Dark blue (#0F172A)
- Foreground: Light gray
- Primary: Lighter blue (#60A5FA)
- Muted: Dark gray

### How It Works

1. **ThemeProvider**: Wraps the entire application in `app/layout.tsx`
   - Uses `next-themes` to manage theme state
   - Stores preference in localStorage
   - Adds/removes `.dark` class on `<html>` element

2. **Tailwind CSS**: Configured with `darkMode: ["class"]`
   - Enables dark mode variants (e.g., `dark:bg-gray-900`)
   - Uses CSS custom properties for consistent theming

3. **Theme Toggle**: Client component that:
   - Reads current theme from `useTheme()` hook
   - Displays appropriate icon
   - Provides dropdown to change theme

## Customizing Colors

To customize dark mode colors, edit `styles/globals.css`:

```css
.dark {
  --background: 222.2 84% 4.9%; /* Main background color */
  --foreground: 210 40% 98%; /* Main text color */
  --primary: 217.2 91.2% 59.8%; /* Primary brand color */
  /* ... other variables ... */
}
```

Colors are in HSL format (Hue, Saturation, Lightness) for easy adjustment.

## Adding Dark Mode to New Components

When creating new components, use Tailwind's dark mode variants:

```tsx
// Example: Card with dark mode support
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
  Content here
</div>

// Or use CSS custom properties
<div className="bg-background text-foreground">
  Content that automatically adapts to theme
</div>
```

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Supports system preference detection via `prefers-color-scheme` media query
- Gracefully degrades in older browsers (defaults to light mode)

## Accessibility

- Theme toggle button includes `sr-only` screen reader text
- Keyboard accessible (can be activated with Enter/Space)
- Respects user's system preferences when "System" is selected
- High contrast ratios maintained in both themes

## Performance

- No flash of unstyled content (FOUC) on page load
- Theme preference loaded from localStorage before render
- Smooth transitions between themes
- Minimal JavaScript overhead

## Troubleshooting

### Theme not persisting

- Check browser localStorage permissions
- Ensure cookies/storage is enabled

### Flash of wrong theme on load

- The `suppressHydrationWarning` prop on `<html>` prevents hydration warnings
- ThemeProvider uses `disableTransitionOnChange` to prevent transition on initial load

### Dark mode not working

1. Verify `tailwind.config.ts` has `darkMode: ["class"]`
2. Check that ThemeProvider is wrapping your app in `app/layout.tsx`
3. Ensure CSS variables are defined in `styles/globals.css`

## Future Enhancements

Possible improvements:

- Add more theme options (e.g., high contrast, colorblind-friendly)
- Custom color pickers for personalized themes
- Schedule theme changes (e.g., dark mode at night)
- Per-page theme preferences
