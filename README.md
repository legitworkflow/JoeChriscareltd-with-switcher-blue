# Joechris Care Ltd Website - Theme Toggle Feature

## Overview
The website now includes a theme toggle button that allows users to switch between:
- **Dark/Blue Theme** (default) - Uses logo2.png (blue logo)
- **Light/White Theme** - Uses logo1.png (white logo)

## How It Works

### Theme Toggle Button
- A circular button is fixed in the top-right corner of the page (below the navbar)
- Click the button to switch between dark and light themes
- The button shows a sun icon (☀️) in dark mode and a moon icon (🌙) in light mode
- The theme preference is saved in the browser's localStorage, so it persists across page visits

### Visual Changes in Light Theme
When you switch to the light theme, the following changes occur:

1. **Background Colors**
   - Main backgrounds change from blue gradients to white/light gray gradients
   - Sections have softer, lighter backgrounds

2. **Text Colors**
   - All text adapts to maintain readability on lighter backgrounds
   - Dark text on light backgrounds instead of light text on dark backgrounds

3. **Navbar**
   - Changes from blue gradient to white/light gray
   - Logo automatically switches from logo2.png (blue) to logo1.png (white)
   - Navigation links change to dark color

4. **Cards & Components**
   - All service cards, value cards, and contact cards maintain their styling
   - Shadows and borders adapt to the lighter theme
   - Icons and accent colors (orange) remain consistent

5. **Buttons**
   - Call-to-action buttons maintain their orange gradient
   - Other buttons adapt their colors appropriately

## Files Included

### Updated Files:
- `index.html` - Home page with theme toggle
- `about.html` - About page with theme toggle  
- `services.html` - Services page with theme toggle
- `contact.html` - Contact page with theme toggle
- `style.css` - Updated CSS with light theme support
- `theme-toggle.js` - JavaScript for theme switching functionality
- `scroll-top-top.js` - Scroll to top button (original)
- `style_polygon.css` - Additional polygon styles (placeholder)

### Logo Images:
- `logo1.png` - White logo (used in light theme)
- `logo2.png` - Blue logo (used in dark theme)

## Installation

1. Place all files in your website directory
2. Ensure the images folder contains:
   - logo1.png
   - logo2.png
   - All other existing images (bg.png, bg1.png, bg2aa.png, bg3.png, bg3a.png, etc.)

3. The theme toggle will work automatically on all pages

## Technical Details

### CSS Variables
The CSS uses CSS custom properties (variables) that change based on the theme:
```css
:root {
  --royal-blue: #4169E1;
  --dark-blue: #2c3e50;
  /* ... other colors */
}

body.light-theme {
  --royal-blue: #1a1a1a;
  --dark-blue: #333333;
  /* ... adapted colors */
}
```

### JavaScript Functionality
- Automatically saves theme preference to localStorage
- Switches logo image source based on theme
- Updates button icon to match current theme
- Applies theme on page load if previously selected

### Browser Compatibility
- Works in all modern browsers
- Uses localStorage for persistence
- Gracefully degrades in older browsers

## Customization

To customize the colors in either theme, edit the CSS variables in `style.css`:
- For dark theme: Edit colors in `:root`
- For light theme: Edit colors in `body.light-theme`

## Notes
- The default theme is the dark/blue theme
- Theme preference is stored per browser/device
- All animations and transitions work smoothly in both themes
- The toggle button is always visible and accessible
