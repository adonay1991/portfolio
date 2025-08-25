# Tailwind CSS v4 Quick Reference

## Cheat Sheet: v3 → v4

### Configuration Files

| v3 | v4 |
|----|-----|
| `tailwind.config.js` | CSS with `@theme` |
| `postcss.config.js` with multiple plugins | Single `@tailwindcss/postcss` |
| `@tailwind base/components/utilities` | `@import "tailwindcss"` |

### Package Changes

```bash
# v3 packages
tailwindcss
postcss
autoprefixer

# v4 packages
tailwindcss@next
@tailwindcss/postcss@next
# OR
@tailwindcss/vite@next (faster)
```

### Syntax Changes

| Feature | v3 | v4 |
|---------|----|----|
| Important | `!h-10` | `h-10!` |
| CSS Variables | `w-[var(--width)]` | `w-(--width)` |
| Border default | `gray-200` | `currentColor` |
| Ring default | `3px blue` | `1px currentColor` |

### CSS Configuration

```css
/* Define theme variables */
@theme {
  /* Creates utility: text-brand, bg-brand, etc */
  --color-brand: #3b82f6;
  
  /* Creates utility: font-display */
  --font-display: "Cal Sans", sans-serif;
  
  /* Creates responsive variant: 3xl:* */
  --breakpoint-3xl: 1920px;
  
  /* Creates utility: rounded-xl */
  --radius-xl: 1rem;
  
  /* Creates spacing: p-18, m-18, etc */
  --spacing-18: 4.5rem;
}

/* Regular CSS variables (no utilities) */
:root {
  --header-height: 64px;
  --sidebar-width: 240px;
}

/* Custom utilities */
@utility gradient-radial {
  background: radial-gradient(circle, var(--tw-gradient-stops));
}

/* Custom variants */
@variant hocus {
  &:hover, &:focus {
    @slot;
  }
}
```

### Common Patterns

#### Colors with Opacity
```css
/* v3 */
.text-blue-500/50 /* 50% opacity */

/* v4 - Same syntax works */
.text-blue-500/50

/* v4 - With CSS variable */
@theme {
  --color-brand: oklch(0.7 0.2 250 / 0.5);
}
```

#### Dark Mode
```css
/* v3 & v4 - Same */
.dark:bg-gray-900

/* v4 - Can use CSS */
@media (prefers-color-scheme: dark) {
  .auto-dark {
    background: theme(--color-gray-900);
  }
}
```

#### Arbitrary Values
```css
/* v3 */
.top-[117px]
.bg-[url('/img/hero.jpg')]

/* v4 - Same syntax */
.top-[117px]
.bg-[url('/img/hero.jpg')]
```

#### Container Queries
```css
/* v4 - Native support */
@container (min-width: 400px) {
  .card {
    display: grid;
  }
}
```

### Performance Commands

```bash
# Development
bun dev

# Check build time
time bun build

# Analyze CSS size
bun build && ls -lh .next/static/css/
```

### Migration Commands

```bash
# Automated migration
bunx @tailwindcss/upgrade@latest

# Manual installation
bun remove tailwindcss postcss autoprefixer
bun add -D tailwindcss@next @tailwindcss/postcss@next

# Check version
bunx tailwindcss --version
```

### Common Gotchas

1. **No Sass/Less/Stylus** - Must use pure CSS
2. **Node 20+ required** for migration tool
3. **Container utility** needs manual config
4. **Plugins** may need updates
5. **CSS-in-JS** libraries may conflict

### Debugging

```css
/* Show all theme variables */
@theme {
  /* Your config */
}

/* Debug utility generation */
@utility debug {
  outline: 2px solid red !important;
}
```

```bash
# Check generated CSS
bunx tailwindcss -i ./src/app/globals.css -o ./debug.css
```

### Best Practices

```css
/* 1. Group theme variables logically */
@theme {
  /* -- Base -- */
  --font-sans: Inter, sans-serif;
  --radius: 0.5rem;
  
  /* -- Colors -- */
  --color-primary: oklch(0.7 0.2 250);
  --color-secondary: oklch(0.6 0.15 200);
  
  /* -- Semantic -- */
  --color-success: theme(--color-green-500);
  --color-error: theme(--color-red-500);
}

/* 2. Use semantic naming */
@theme {
  /* Instead of: --color-blue-500 */
  --color-brand: oklch(0.6 0.2 250);
  --color-brand-hover: oklch(0.55 0.22 250);
}

/* 3. Leverage CSS features */
.dynamic-padding {
  /* CSS calc() works great */
  padding: calc(theme(--spacing-4) * var(--scale, 1));
}

/* 4. Component-specific utilities */
@utility btn-primary {
  @apply bg-primary text-primary-foreground rounded-md px-4 py-2;
  @apply hover:bg-primary/90 transition-colors;
}
```

### File Structure

```
project/
├── src/
│   ├── app/
│   │   └── globals.css    # Main Tailwind import + theme
│   └── styles/
│       ├── theme.css       # Optional: Theme variables only
│       └── utilities.css   # Optional: Custom utilities
├── postcss.config.mjs      # Just @tailwindcss/postcss
└── package.json           # Updated dependencies
```

### Quick Wins with v4

1. **Faster builds**: 5-100x improvement
2. **Smaller CSS**: Better tree-shaking
3. **No config file**: One less file to manage
4. **Native CSS**: Use modern features directly
5. **Type safety**: Better IDE support

### Emergency Rollback

```bash
# If v4 breaks everything
git stash
git checkout main
bun install
bun dev
```

## Summary

Key differences to remember:
- **Config**: JS → CSS
- **Import**: `@tailwind` → `@import`
- **Speed**: 100x faster incremental builds
- **Syntax**: Minor changes (important, variables)
- **Philosophy**: CSS-first, not utility-first

The migration is mostly automated, but understanding these concepts helps troubleshoot issues.