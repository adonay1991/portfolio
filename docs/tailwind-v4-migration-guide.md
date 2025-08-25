# Tailwind CSS v4 Migration Guide

## Table of Contents
1. [Overview](#overview)
2. [Major Changes](#major-changes)
3. [Prerequisites](#prerequisites)
4. [Migration Process](#migration-process)
5. [Breaking Changes](#breaking-changes)
6. [CSS-First Configuration](#css-first-configuration)
7. [Performance Improvements](#performance-improvements)
8. [Common Issues & Solutions](#common-issues--solutions)
9. [Best Practices](#best-practices)

## Overview

Tailwind CSS v4.0 (released January 2025) is a complete rewrite of the framework, representing the most significant update since its inception. The new version prioritizes performance, modern CSS features, and a revolutionary CSS-first configuration approach.

### Key Highlights
- **5x faster** full builds
- **100x faster** incremental builds (microseconds)
- **CSS-first configuration** (no more `tailwind.config.js`)
- **Built-in Lightning CSS** integration
- **Native CSS features** (cascade layers, @property, color-mix())
- **Automatic content detection**

## Major Changes

### 1. Architecture Overhaul
- Tailwind is no longer just a PostCSS plugin but a complete CSS build tool
- Lightning CSS (Rust-powered) replaces PostCSS for parsing
- Built-in @import handling, vendor prefixing, and nesting support

### 2. Configuration Paradigm Shift
- **OUT**: `tailwind.config.js` (JavaScript)
- **IN**: CSS-based configuration using `@theme` directive

### 3. Package Structure
```bash
# v3
npm install tailwindcss

# v4 - Separate packages for different tools
npm install tailwindcss
npm install @tailwindcss/postcss  # For PostCSS integration
npm install @tailwindcss/vite     # For Vite integration (recommended)
npm install @tailwindcss/cli      # For CLI usage
```

## Prerequisites

### Browser Support
Tailwind CSS v4 requires:
- Safari 16.4+
- Chrome 111+
- Firefox 128+

**⚠️ WARNING**: If you need to support older browsers, stick with v3.4.

### Node.js Requirements
- Node.js 20 or higher for the migration tool
- Bun support available

## Migration Process

### Step 1: Create a New Branch
```bash
git checkout -b migrate-to-tailwind-v4
```

### Step 2: Run the Automated Migration Tool
```bash
npx @tailwindcss/upgrade@latest
```

This tool will:
- Update dependencies
- Migrate `tailwind.config.js` to CSS
- Update template files
- Handle most breaking changes automatically

### Step 3: Manual CSS Configuration

Create or update your main CSS file:

```css
/* app.css or globals.css */
@import "tailwindcss";

/* CSS-first configuration */
@theme {
  /* Colors */
  --color-primary-50: oklch(0.98 0.02 250);
  --color-primary-100: oklch(0.95 0.04 250);
  --color-primary-200: oklch(0.91 0.08 250);
  --color-primary-300: oklch(0.84 0.14 250);
  --color-primary-400: oklch(0.74 0.19 250);
  --color-primary-500: oklch(0.62 0.22 250);
  --color-primary-600: oklch(0.52 0.20 250);
  --color-primary-700: oklch(0.43 0.17 250);
  --color-primary-800: oklch(0.35 0.14 250);
  --color-primary-900: oklch(0.28 0.10 250);
  
  /* Typography */
  --font-display: "Cal Sans", "Inter", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  
  /* Breakpoints */
  --breakpoint-3xl: 1920px;
  --breakpoint-4xl: 2560px;
  
  /* Animation */
  --ease-spring: cubic-bezier(0.5, -0.5, 0.1, 1.5);
  --ease-bounce: cubic-bezier(0.4, 2.5, 0.6, 1);
  
  /* Spacing */
  --spacing-18: 4.5rem;
  --spacing-22: 5.5rem;
}

/* Custom utilities */
@utility blur-xl {
  filter: blur(20px);
}

/* Custom variants */
@variant data-active {
  &[data-active="true"] {
    @slot;
  }
}
```

### Step 4: Update Build Configuration

#### For Next.js with PostCSS:
```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {}
  }
}
```

#### For Vite (Recommended for Performance):
```javascript
// vite.config.js
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    // other plugins...
  ],
})
```

### Step 5: Update Package.json
```json
{
  "devDependencies": {
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0"
  }
}
```

## Breaking Changes

### 1. Import Syntax
```css
/* v3 */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* v4 */
@import "tailwindcss";
```

### 2. Configuration Location
```javascript
// v3 - tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3490dc'
      }
    }
  }
}
```

```css
/* v4 - In your CSS file */
@theme {
  --color-primary: #3490dc;
}
```

### 3. Important Modifier Syntax
```html
<!-- v3 -->
<div class="!h-10">

<!-- v4 -->
<div class="h-10!">
```

### 4. CSS Variable Syntax
```html
<!-- v3 -->
<div class="mr-[var(--header-margin,0px)]">

<!-- v4 -->
<div class="mr-(--header-margin,0px)">
```

### 5. Default Utility Values

#### Border Color
```css
/* v3: Defaults to gray-200 */
.border { border-color: rgb(229 231 235); }

/* v4: Defaults to currentColor */
.border { border-color: currentColor; }
```

#### Ring Utility
```css
/* v3: 3px blue ring */
.ring { 
  --tw-ring-width: 3px;
  --tw-ring-color: rgb(59 130 246);
}

/* v4: 1px currentColor ring */
.ring {
  --tw-ring-width: 1px;
  --tw-ring-color: currentColor;
}
```

### 6. Preflight Changes
- Placeholder text: Now uses `currentColor` at 50% opacity (was `gray-400`)
- Buttons: Now use `cursor: default` (was `cursor: pointer`)
- Dialog elements: Margins are now reset

### 7. Container Utility
```javascript
// v3 - tailwind.config.js
module.exports = {
  theme: {
    container: {
      center: true,
      padding: '2rem'
    }
  }
}
```

```css
/* v4 - Use custom utility */
@layer utilities {
  .container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }
}
```

### 8. CSS Preprocessors
**⚠️ BREAKING**: Tailwind v4 is NOT compatible with:
- Sass/SCSS
- Less
- Stylus

You must use pure CSS or PostCSS. Tailwind v4 IS your preprocessor.

## CSS-First Configuration

### Theme Variables
```css
@theme {
  /* Design tokens that create utility classes */
  --color-brand: oklch(0.7 0.2 250);
  --font-heading: "Cal Sans", sans-serif;
  --radius-xl: 1.5rem;
}
```

### Regular CSS Variables
```css
:root {
  /* Regular CSS variables (no utility classes) */
  --header-height: 64px;
  --sidebar-width: 240px;
}
```

### Custom Utilities
```css
@utility gradient-brand {
  background: linear-gradient(135deg, 
    theme(--color-brand),
    theme(--color-brand-dark)
  );
}
```

### Referencing Theme Values
```css
.custom-component {
  /* Reference theme values directly */
  color: theme(--color-brand);
  font-family: theme(--font-heading);
  border-radius: theme(--radius-xl);
}
```

## Performance Improvements

### Build Speed Comparisons
| Operation | v3 | v4 | Improvement |
|-----------|----|----|-------------|
| Full Build | 2000ms | 400ms | 5x faster |
| Incremental Build | 800ms | 8ms | 100x faster |
| No-change Build | 50ms | 0.05ms | 1000x faster |

### Optimization Features
1. **Automatic Content Detection**: No need for content configuration
2. **Lightning CSS Integration**: Rust-powered CSS processing
3. **Smart Caching**: Microsecond rebuilds when no changes detected
4. **Parallel Processing**: Multi-threaded compilation

## Common Issues & Solutions

### Issue 1: Missing Utilities After Migration
**Problem**: Some custom utilities don't work after migration.
**Solution**: Ensure they're defined using the new `@utility` directive:
```css
@utility custom-gradient {
  background: linear-gradient(to right, #667eea, #764ba2);
}
```

### Issue 2: Build Errors with Sass/SCSS
**Problem**: `Error: Sass is not supported in Tailwind CSS v4`
**Solution**: Convert all Sass files to pure CSS or use PostCSS plugins for nesting.

### Issue 3: Container Not Centered
**Problem**: Container utility no longer centers automatically.
**Solution**: Create a custom container class:
```css
@layer components {
  .container-center {
    @apply container mx-auto px-4;
  }
}
```

### Issue 4: Colors Look Different
**Problem**: Colors appear slightly different after migration.
**Solution**: v4 uses OKLCH color space by default. Adjust your color values or use the original hex/rgb values.

### Issue 5: PostCSS Plugins Not Working
**Problem**: Other PostCSS plugins stopped working.
**Solution**: Ensure they're compatible with v4 or find Lightning CSS alternatives.

## Best Practices

### 1. Use Native CSS Features
Leverage modern CSS instead of JavaScript solutions:
```css
/* Use CSS variables for dynamic values */
.dynamic-spacing {
  padding: var(--user-padding, 1rem);
}

/* Use container queries */
@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
```

### 2. Organize Theme Variables
```css
@theme {
  /* Group by category */
  
  /* -- Colors -- */
  --color-primary: /* ... */;
  --color-secondary: /* ... */;
  
  /* -- Typography -- */
  --font-display: /* ... */;
  --font-body: /* ... */;
  
  /* -- Spacing -- */
  --spacing-section: /* ... */;
  --spacing-card: /* ... */;
}
```

### 3. Prefer Vite Plugin Over PostCSS
For optimal performance:
```bash
# Install Vite plugin
npm install @tailwindcss/vite

# Remove PostCSS plugin
npm uninstall @tailwindcss/postcss
```

### 4. Use Source Directive for Explicit Content
```css
@import "tailwindcss";

/* Explicitly define source files if auto-detection fails */
@source "../components/**/*.tsx";
@source "../app/**/*.tsx";
```

### 5. Gradual Migration Strategy
1. Run the migration tool
2. Fix critical breaking changes
3. Test thoroughly in development
4. Gradually refactor to use new features
5. Remove legacy configuration

## Verification Checklist

After migration, verify:

- [ ] All pages render correctly
- [ ] Custom colors appear as expected
- [ ] Responsive breakpoints work
- [ ] Dark mode functions properly
- [ ] Build times have improved
- [ ] No console errors in development
- [ ] Production build succeeds
- [ ] All interactive components work
- [ ] Forms maintain proper styling
- [ ] Animations run smoothly

## Resources

- [Official Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Migration Tool](https://github.com/tailwindlabs/tailwindcss/tree/next/packages/@tailwindcss/upgrade)
- [Tailwind CSS Blog](https://tailwindcss.com/blog/tailwindcss-v4)
- [Lightning CSS Documentation](https://lightningcss.dev/)
- [Community Discord](https://tailwindcss.com/discord)

## Summary

Tailwind CSS v4 represents a paradigm shift from utility-first CSS framework to a complete CSS build tool. The migration requires careful planning but offers substantial performance improvements and a more intuitive configuration experience. The CSS-first approach aligns better with modern web standards and eliminates the JavaScript configuration complexity.

Key takeaways:
1. Use the automated migration tool as a starting point
2. Embrace CSS-first configuration
3. Leverage native CSS features
4. Test thoroughly before deploying
5. Consider using Vite for optimal performance

The investment in migration pays off through dramatically improved build times, better developer experience, and alignment with future web standards.