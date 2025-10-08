# Car Comparison Feature Guide

## Overview

The car comparison feature allows users to compare up to 3 vehicles side-by-side to help make informed purchasing decisions.

## How to Use the Compare Feature

### Step 1: Add Cars to Comparison

You can add cars to comparison from two places:

#### A. From Inventory Page (`/inventory`)

1. Browse the inventory
2. Each car card has a **"Compare"** button at the bottom
3. Click the button to add the car to your comparison list
4. The button will change to **"In Compare"** with a checkmark ✓
5. Click again to remove from comparison

#### B. From Car Detail Page (`/car/[slug]`)

1. View any car's detail page
2. In the right sidebar, find the **"Compare"** button
3. Click to add/remove the car from comparison
4. The button shows **"In Compare"** when added

### Step 2: View the Compare Bar

Once you add at least one car:

- A **floating compare bar** appears at the bottom of the screen
- Shows all selected cars (up to 3)
- Displays:
  - Car thumbnail image
  - Year, make, and model
  - Price
  - Remove button (X) for each car

### Step 3: Compare Vehicles

1. Add **at least 2 cars** to comparison (maximum 3)
2. Click the **"Compare"** button in the compare bar
3. You'll be taken to `/compare` page with side-by-side comparison

### Step 4: View Comparison Table

The comparison page shows:

- **Side-by-side table** with all specifications
- Price comparison
- Mileage, fuel type, transmission
- Year, color, location
- Body type, drivetrain
- Features list for each car
- Photos

### Step 5: Manage Comparison

From the compare page or compare bar:

- **Remove individual cars**: Click the X button on any car
- **Clear all**: Click "Clear All" button in the compare bar
- **Add more cars**: Go back to inventory and add more (up to 3 total)

## Features

### Maximum Limit

- **Maximum 3 cars** can be compared at once
- If you try to add a 4th car, you'll see an error message
- Remove a car first before adding another

### Persistent Storage

- Your comparison selection is **saved in browser storage**
- Cars remain in comparison even after:
  - Closing the browser
  - Navigating between pages
  - Page refresh
- To clear: Click "Clear All" or remove cars individually

### Visual Indicators

- **Compare button states**:
  - Default: "Compare" with + icon
  - Added: "In Compare" with ✓ icon
- **Compare bar**:
  - Shows count: "Compare (2/3)"
  - Scrollable if on small screens
  - Fixed at bottom of viewport

### Responsive Design

- **Desktop**: Compare bar shows all cars with thumbnails
- **Mobile**: Compare bar scrolls horizontally
- **Tablet**: Optimized layout for medium screens

## Button Locations

### 1. Inventory Page

```
┌─────────────────┐
│  Car Card       │
│  [Image]        │
│  Title & Price  │
│  Specs          │
├─────────────────┤
│ [Compare] [View]│ ← Compare button here
└─────────────────┘
```

### 2. Car Detail Page

```
Right Sidebar:
┌──────────────────┐
│ Lead Form        │
│ [Submit]         │
├──────────────────┤
│ [+ Compare]      │ ← Compare button here
├──────────────────┤
│ [Share this car] │
└──────────────────┘
```

### 3. Compare Bar (Bottom of Page)

```
Bottom Bar (Always Visible):
┌────────────────────────────────────────┐
│ Compare (2/3)  [Car1] [Car2]  [Compare]│
│                  [X]    [X]   [Clear]  │
└────────────────────────────────────────┘
```

## Technical Details

### State Management

- Uses **Zustand** for state management
- Store location: `lib/compare-store.ts`
- Persisted in **localStorage** under key: `compare-storage`

### Components

1. **`AddToCompareButton`** (`components/AddToCompareButton.tsx`)
   - Add/remove cars from comparison
   - Shows current state (added or not)
   - Toast notifications on add/remove

2. **`CompareBar`** (`components/CompareBar.tsx`)
   - Floating bar at bottom
   - Displays selected cars
   - Navigate to compare page
   - Clear all functionality

3. **`CompareTable`** (`components/CompareTable.tsx`)
   - Renders side-by-side comparison
   - Shows all car specs
   - Highlight differences

### Data Flow

```
User clicks "Compare"
    ↓
AddToCompareButton handles click
    ↓
Updates Zustand store
    ↓
Store persists to localStorage
    ↓
CompareBar re-renders
    ↓
Shows updated car list
```

### API Endpoint

**Endpoint**: `/api/cars/compare`

**Method**: GET

**Query Parameters**:

- `ids`: Comma-separated list of car IDs (e.g., `ids=id1,id2,id3`)

**Response**:

```json
{
  "cars": [
    {
      "id": "...",
      "make": "Toyota",
      "model": "Camry",
      "year": 2023
      // ... full car data
    }
  ]
}
```

## User Experience

### Toast Notifications

**When adding a car**:

- Title: "Added to comparison"
- Message: "2023 Toyota Camry added"

**When removing a car**:

- Title: "Removed from comparison"
- Message: "2023 Toyota Camry removed"

**When limit reached**:

- Title: "Maximum reached"
- Message: "You can compare up to 3 vehicles at a time"
- Type: Error (red)

### Empty State

If you visit `/compare` without selecting any cars:

```
┌─────────────────────────┐
│ No Vehicles Selected    │
│                         │
│ Start by browsing our   │
│ inventory and selecting │
│ vehicles to compare     │
│                         │
│ [Browse Inventory]      │
└─────────────────────────┘
```

## Tips

1. **Choose similar cars**: Compare cars in the same category (e.g., all sedans or all SUVs) for meaningful comparison

2. **Price range**: Compare cars in similar price ranges for fair evaluation

3. **Clear regularly**: Clear your comparison list when done to start fresh

4. **Mobile friendly**: On mobile, swipe left/right in the compare bar to see all selected cars

5. **Quick compare**: You can click "Compare" with just 2 cars; no need to wait for 3

## Troubleshooting

### Compare button not working?

- **Check browser storage**: Ensure cookies/local storage is enabled
- **Clear cache**: Try clearing browser cache and reload
- **Try incognito**: Test in a private/incognito window

### Cars not showing in compare bar?

- **Refresh the page**: Sometimes state needs to sync
- **Check localStorage**: Open DevTools > Application > Local Storage
- **Clear and re-add**: Click "Clear All" and add cars again

### Compare page shows "No vehicles selected"?

- **URL check**: Ensure URL has `?ids=...` parameter
- **Add cars first**: Go to inventory and add at least 2 cars
- **Direct access**: Don't bookmark compare page; always access via compare bar

### Can't add more cars?

- **Maximum reached**: You can only add 3 cars total
- **Remove first**: Remove an existing car before adding a new one
- **Check count**: Look at compare bar counter (e.g., "3/3" means full)

## Best Practices

### For Optimal Comparison

✅ **Do**:

- Compare 2-3 cars from the same category
- Compare cars in similar condition (all new or all used)
- Compare cars in similar price ranges
- Clear comparison when done

❌ **Don't**:

- Compare completely different car types (sedan vs truck)
- Mix new and used cars (different value propositions)
- Keep old comparisons for weeks (prices may change)
- Try to add more than 3 cars

## Future Enhancements

Possible improvements:

- Save comparison lists with names
- Share comparison with others via link
- Print comparison table
- Email comparison to yourself
- Compare more than 3 cars (tabbed view)
- Highlight key differences automatically
- Add notes to each car in comparison
- Export comparison as PDF
