# Mobile Menu Guide

## Overview

The application now includes a responsive hamburger menu for mobile devices, ensuring full navigation access on smaller screens.

## Features

### Public Site Mobile Menu

- **Hamburger Icon**: Three-line menu icon (☰) appears on screens smaller than 768px
- **Slide-out Drawer**: Smooth animation from the right side
- **Full Navigation**: Access to all pages (Home, Inventory, Compare, About, Contact)
- **Theme Toggle**: Quick access to change theme (Light/Dark/System)
- **Auto-close**: Menu automatically closes when navigating to a new page

### Admin Panel Mobile Menu

- **Hamburger Icon**: Appears on mobile screens in admin dashboard
- **Slide-out Drawer**: Smooth animation from the left side
- **Admin Navigation**: Quick access to Dashboard, Cars, Leads, Testimonials, and Users
- **Responsive Header**: User name hidden on very small screens, theme toggle always visible

## How It Works

### Mobile Navigation Behavior

**Breakpoints:**

- **Mobile**: < 768px (shows hamburger menu)
- **Desktop**: ≥ 768px (shows full navigation bar)

**Public Site:**

- Desktop: Full navigation bar with links + theme toggle
- Mobile: Logo + theme toggle + hamburger menu

**Admin Panel:**

- Desktop: Sidebar + header with user info + theme toggle
- Mobile: Hamburger menu + header with theme toggle

### User Experience

1. **Opening Menu:**
   - Tap the hamburger icon (☰)
   - Drawer slides in from the side
   - Overlay appears behind the menu

2. **Navigating:**
   - Tap any link to navigate
   - Menu automatically closes
   - Smooth page transition

3. **Closing Menu:**
   - Tap the X button in the top-right
   - Tap outside the menu (on the overlay)
   - Navigate to a page

## Components

### MobileNav Component

**Location:** `components/MobileNav.tsx`

**Features:**

- Uses Radix UI Sheet component (accessible drawer)
- Includes all public navigation links
- Integrated theme selector
- Smooth open/close animations
- Keyboard accessible

**Usage:**

```tsx
import { MobileNav } from "@/components/MobileNav";

<MobileNav />;
```

### AdminMobileNav Component

**Location:** `components/AdminMobileNav.tsx`

**Features:**

- Admin-specific navigation links
- Slides from the left (opposite of public menu)
- Consistent styling with admin sidebar
- Auto-closes on navigation

**Usage:**

```tsx
import { AdminMobileNav } from "@/components/AdminMobileNav";

<AdminMobileNav />;
```

### Sheet Component

**Location:** `components/ui/sheet.tsx`

**Features:**

- Built on Radix UI Dialog
- Supports 4 slide directions (top, right, bottom, left)
- Backdrop overlay
- Focus management
- Keyboard navigation (Esc to close)
- Screen reader friendly

## Technical Details

### Responsive Classes

```tsx
// Show only on mobile
className = "md:hidden";

// Hide on mobile, show on desktop
className = "hidden md:flex";
className = "hidden md:block";

// Responsive padding
className = "px-4 md:px-6"; // 16px mobile, 24px desktop
```

### Animation Details

**Open Animation:**

- Slide in: 500ms
- Fade in backdrop: smooth

**Close Animation:**

- Slide out: 300ms
- Fade out backdrop: smooth

### Accessibility Features

✅ **Keyboard Navigation:**

- Tab through menu items
- Esc key closes menu
- Enter/Space activates links

✅ **Screen Readers:**

- Descriptive ARIA labels
- Proper heading hierarchy
- Focus management

✅ **Touch Targets:**

- Minimum 44x44px tap areas
- Adequate spacing between links
- Large close button

## Customization

### Change Menu Side

Edit the `side` prop in the component:

```tsx
// Right side (default for public)
<SheetContent side="right">

// Left side (default for admin)
<SheetContent side="left">

// Top or bottom
<SheetContent side="top">
<SheetContent side="bottom">
```

### Adjust Menu Width

Edit the className:

```tsx
// Current
<SheetContent side="right" className="w-[300px] sm:w-[400px]">

// Wider
<SheetContent side="right" className="w-[350px] sm:w-[450px]">

// Narrower
<SheetContent side="right" className="w-[250px] sm:w-[350px]">
```

### Styling Menu Items

Edit the link classes in the component:

```tsx
<Link href="/" className="py-2 text-lg font-medium transition-colors hover:text-primary">
  Home
</Link>
```

## Browser Support

- ✅ iOS Safari (iPhone, iPad)
- ✅ Chrome Mobile (Android)
- ✅ Samsung Internet
- ✅ Firefox Mobile
- ✅ All modern mobile browsers

## Testing

### Test on Real Devices

1. Open on mobile phone
2. Verify hamburger icon appears
3. Tap to open menu
4. Test navigation
5. Test theme toggle
6. Verify smooth animations

### Test Responsive Breakpoints

1. Open browser dev tools
2. Toggle device emulation
3. Resize viewport
4. Verify menu appears/disappears at 768px breakpoint
5. Test different device sizes (iPhone, iPad, Android)

### Test Accessibility

1. Navigate with keyboard only
2. Test with screen reader
3. Verify focus indicators
4. Check touch target sizes

## Performance

- **Lazy Loading**: Menu content loaded only when needed
- **Smooth Animations**: GPU-accelerated transforms
- **Small Bundle**: Minimal JavaScript overhead
- **No Layout Shift**: Menu doesn't affect page layout

## Common Issues & Solutions

### Menu not appearing

- Check viewport width (must be < 768px)
- Verify `md:hidden` class is applied
- Check browser console for errors

### Menu not closing on navigation

- Ensure `onClick={() => setOpen(false)}` is on each link
- Verify useState hook is working

### Animations stuttering

- Check for CSS conflicts
- Ensure hardware acceleration is enabled
- Test on actual device (not just emulator)

### Theme toggle not working in menu

- Verify ThemeProvider is wrapping the app
- Check ThemeToggle component import
- Ensure localStorage is enabled

## Future Enhancements

Possible improvements:

- Add search bar in mobile menu
- Include user profile in mobile menu
- Add swipe gestures to close
- Remember menu state (if desired)
- Add sub-menus for complex navigation
