# Next.js + Tailwind CSS v4 Migration Guide

## Quick Start Migration for This Project

This guide specifically covers migrating this Next.js portfolio project from Tailwind CSS v3 to v4.

## Pre-Migration Checklist

Current setup:
- Next.js 15.2.4 with App Router
- Tailwind CSS 3.x
- PostCSS configuration
- Bun package manager
- shadcn/ui components

## Step-by-Step Migration

### Step 1: Backup Current Configuration

```bash
# Create backup branch
git checkout -b backup-tailwind-v3
git add .
git commit -m "Backup before Tailwind v4 migration"
git checkout main
git checkout -b migrate-tailwind-v4
```

### Step 2: Run Automated Migration

```bash
# Using Bun (recommended for this project)
bunx @tailwindcss/upgrade@latest

# Or with npm
npx @tailwindcss/upgrade@latest
```

### Step 3: Update Dependencies

```bash
# Remove old packages
bun remove tailwindcss postcss autoprefixer

# Install v4 packages
bun add -D tailwindcss@next @tailwindcss/postcss@next

# For Vite integration (optional but faster)
bun add -D @tailwindcss/vite@next
```

### Step 4: Convert tailwind.config.ts to CSS

The migration tool should handle this, but here's the manual conversion:

**Before (tailwind.config.ts):**
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
      },
      fontFamily: {
        sans: ["var(--font-instrument-sans)"],
        display: ["var(--font-space-grotesk)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

**After (in app/globals.css):**
```css
@import "tailwindcss";

@theme {
  /* Colors - Using HSL for compatibility with shadcn/ui */
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  
  /* Fonts */
  --font-sans: var(--font-instrument-sans), system-ui, sans-serif;
  --font-display: var(--font-space-grotesk), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;
  --font-body: var(--font-outfit), system-ui, sans-serif;
  
  /* Custom spacing */
  --spacing-18: 4.5rem;
  --spacing-22: 5.5rem;
  
  /* Animation */
  --animate-duration: 150ms;
  --animate-delay: 0ms;
}

/* shadcn/ui compatibility layer */
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }
  
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}
```

### Step 5: Update PostCSS Configuration

**postcss.config.mjs:**
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

### Step 6: Fix Import Statements

**app/globals.css:**
```css
/* Old */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* New */
@import "tailwindcss";
```

### Step 7: Update shadcn/ui Components

Most shadcn/ui components should work, but check for:

1. **Important modifier syntax:**
```tsx
// Old
<div className="!h-10">

// New
<div className="h-10!">
```

2. **Arbitrary value syntax:**
```tsx
// Old
<div className="w-[calc(100%-2rem)]">

// New - might need adjustment
<div className="w-[calc(100%-2rem)]">
```

### Step 8: Fix Common Breaking Changes

#### Border Utilities
```tsx
// Add explicit border color if needed
// Old: border (gray-200 by default)
<div className="border">

// New: border (currentColor by default)
<div className="border border-border">
```

#### Ring Utilities
```tsx
// Old: ring (3px blue)
<button className="ring">

// New: ring (1px currentColor)
<button className="ring ring-2 ring-primary">
```

#### Container
```css
/* Add custom container if needed */
@utility container-center {
  @apply container mx-auto px-4 sm:px-6 lg:px-8;
}
```

### Step 9: Update Dynamic Styles

For components using dynamic classes:

```tsx
// utils/cn.ts should still work
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Step 10: Test Critical Components

Test these components specifically:
- Navigation
- Theme toggle (dark mode)
- Form inputs
- Buttons
- Cards
- Modals/Dialogs
- Animations

### Step 11: Performance Optimization

Consider switching to Vite plugin for better performance:

```javascript
// next.config.js
import tailwindcss from '@tailwindcss/vite'

// Note: This requires additional Next.js configuration
// Stick with PostCSS for now unless performance is critical
```

## Testing Checklist

```bash
# Development build
bun dev

# Production build
bun build

# Type checking
bun typecheck

# Linting
bun lint
```

Verify:
- [ ] Homepage loads correctly
- [ ] Dark mode toggle works
- [ ] All routes accessible
- [ ] Forms styled correctly
- [ ] Responsive design intact
- [ ] Animations working
- [ ] No console errors
- [ ] Build succeeds

## Rollback Plan

If issues arise:
```bash
# Rollback to v3
git checkout backup-tailwind-v3
bun install
```

## Known Issues & Solutions

### Issue: shadcn/ui components broken
**Solution**: Wait for official shadcn/ui v4 support or manually update component styles

### Issue: CSS variables not working
**Solution**: Ensure theme variables use `--color-` prefix in @theme block

### Issue: Build errors with plugins
**Solution**: Check if plugins have v4 versions or find alternatives

### Issue: Hydration mismatches
**Solution**: Ensure CSS is loaded consistently between server and client

## Next Steps After Migration

1. **Remove unused CSS**: v4's better tree-shaking should reduce bundle size
2. **Optimize theme**: Convert remaining JS config to CSS
3. **Update CI/CD**: Ensure build pipeline uses Node 20+
4. **Monitor performance**: Compare build times before/after
5. **Update documentation**: Document any custom utilities or patterns

## Resources

- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [Next.js + Tailwind Integration](https://nextjs.org/docs/app/building-your-application/styling/tailwind-css)
- [shadcn/ui GitHub Issues](https://github.com/shadcn-ui/ui/issues) (check for v4 compatibility)
- [Tailwind CSS Discord](https://tailwindcss.com/discord)

## Summary

The migration from Tailwind CSS v3 to v4 in a Next.js project involves:
1. Running the automated migration tool
2. Converting JS configuration to CSS
3. Updating import statements
4. Fixing breaking changes
5. Testing thoroughly

Expected benefits:
- 5-100x faster builds
- Cleaner configuration
- Better performance
- Modern CSS features
- Smaller bundle size

The migration should take 1-2 hours for this project size, with most time spent on testing and fixing edge cases.