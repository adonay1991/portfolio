# Project-Specific Tailwind v4 Migration

## Current Configuration Analysis

Your project uses:
- Tailwind CSS v3 with TypeScript config
- shadcn/ui components (heavily reliant on CSS variables)
- Custom container configuration
- tailwindcss-animate plugin
- Next.js font variables
- Dark mode with class strategy

## Converted Configuration for v4

### Step 1: New globals.css

```css
/* src/app/globals.css */
@import "tailwindcss";

/* Theme configuration - replaces tailwind.config.ts */
@theme {
  /* Container breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
  
  /* Custom spacing for container padding */
  --spacing-container-sm: 2rem;
  --spacing-container-lg: 4rem;
  --spacing-container-xl: 5rem;
  --spacing-container-2xl: 6rem;
  
  /* Font families from Next.js font loading */
  --font-sans: var(--font-instrument-sans), system-ui, sans-serif;
  --font-display: var(--font-space-grotesk), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;
  --font-logo: var(--font-outfit), system-ui, sans-serif;
  
  /* Colors that work with shadcn/ui */
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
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
  
  /* Chart colors */
  --color-chart-1: hsl(var(--chart-1));
  --color-chart-2: hsl(var(--chart-2));
  --color-chart-3: hsl(var(--chart-3));
  --color-chart-4: hsl(var(--chart-4));
  --color-chart-5: hsl(var(--chart-5));
  
  /* Border radius using CSS variables */
  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);
}

/* Custom container utility to replace config */
@utility container-custom {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
  
  @media (min-width: 640px) {
    max-width: 640px;
    padding-left: 2rem;
    padding-right: 2rem;
  }
  
  @media (min-width: 768px) {
    max-width: 768px;
  }
  
  @media (min-width: 1024px) {
    max-width: 1024px;
    padding-left: 4rem;
    padding-right: 4rem;
  }
  
  @media (min-width: 1280px) {
    max-width: 1280px;
    padding-left: 5rem;
    padding-right: 5rem;
  }
  
  @media (min-width: 1536px) {
    max-width: 1536px;
    padding-left: 6rem;
    padding-right: 6rem;
  }
}

/* Animations from tailwindcss-animate plugin */
@keyframes accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}

@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}

@utility animate-accordion-down {
  animation: accordion-down 0.2s ease-out;
}

@utility animate-accordion-up {
  animation: accordion-up 0.2s ease-out;
}

/* Keep existing shadcn/ui CSS variables */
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
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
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
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
  }
}

/* Rest of your existing CSS */
```

### Step 2: Migration Script

Create `scripts/migrate-to-v4.sh`:

```bash
#!/bin/bash

echo "🚀 Starting Tailwind CSS v4 Migration..."

# Step 1: Backup
echo "📦 Creating backup..."
git checkout -b tailwind-v4-migration-$(date +%Y%m%d-%H%M%S)

# Step 2: Run automated migration
echo "🔄 Running migration tool..."
bunx @tailwindcss/upgrade@latest

# Step 3: Update dependencies
echo "📦 Updating packages..."
bun remove tailwindcss postcss autoprefixer tailwindcss-animate
bun add -D tailwindcss@next @tailwindcss/postcss@next

# Step 4: Update PostCSS config
echo "⚙️ Updating PostCSS config..."
cat > postcss.config.mjs << 'EOF'
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
EOF

# Step 5: Remove old config
echo "🗑️ Removing old config..."
rm -f tailwind.config.ts tailwind.config.js

# Step 6: Update package.json scripts
echo "📝 Updating scripts..."
bun run build

echo "✅ Migration complete! Please review changes and test thoroughly."
```

### Step 3: Component Updates

Update components that might break:

#### Container Usage
```tsx
// Before
<div className="container">

// After
<div className="container-custom">
// OR use standard container with custom styles
<div className="container mx-auto px-4 sm:px-6 lg:px-8">
```

#### Animation Classes
```tsx
// The tailwindcss-animate classes need replacement
// Before
<div className="animate-accordion-down">

// After (already defined as custom utility)
<div className="animate-accordion-down">
```

### Step 4: Testing Checklist

```bash
# 1. Test development server
bun dev
# Check: No errors in console

# 2. Test all routes
# - / (homepage)
# - /login
# - /dashboard
# - /unauthorized

# 3. Test dark mode
# Toggle dark mode and verify styles

# 4. Test responsive design
# Check all breakpoints

# 5. Test production build
bun build

# 6. Type checking
bun typecheck

# 7. Verify shadcn/ui components
# - Buttons
# - Cards
# - Forms
# - Modals
```

### Step 5: Known Issues for This Project

1. **shadcn/ui compatibility**: Components should work but monitor for updates
2. **Container utility**: Must use custom utility or explicit classes
3. **Animation plugin**: Replaced with custom utilities
4. **Font variables**: Continue working through CSS variables

### Step 6: Performance Comparison

Run before and after migration:

```bash
# Before migration
time bun build
du -sh .next/static/css/

# After migration
time bun build
du -sh .next/static/css/
```

Expected improvements:
- Build time: ~5x faster
- CSS size: ~20-30% smaller
- Dev server: ~10x faster hot reload

### Step 7: Rollback Plan

If critical issues occur:

```bash
# Stash v4 changes
git stash

# Return to main
git checkout main

# Reinstall v3
bun install

# Restart dev server
bun dev
```

## Final Notes

This migration maintains:
- All shadcn/ui functionality
- Dark mode support
- Custom fonts
- Responsive design
- All existing utilities

The main changes are:
- Configuration moved to CSS
- Faster build times
- Modern CSS features
- Cleaner project structure

Monitor the shadcn/ui repository for official v4 support and updates.