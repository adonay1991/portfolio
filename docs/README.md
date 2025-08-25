# Tailwind CSS v4 Migration Documentation

This folder contains comprehensive documentation for migrating from Tailwind CSS v3 to v4.

## Documentation Structure

### 1. [General Migration Guide](./tailwind-v4-migration-guide.md)
Complete overview of Tailwind CSS v4 changes, features, and migration process.
- Major architectural changes
- Breaking changes and solutions
- Performance improvements
- Best practices

### 2. [Next.js Specific Guide](./nextjs-tailwind-v4-migration.md)
Tailored guide for Next.js projects using Tailwind CSS.
- Next.js + Tailwind v4 integration
- PostCSS vs Vite configuration
- shadcn/ui compatibility
- Step-by-step migration

### 3. [Quick Reference](./tailwind-v4-quick-reference.md)
Cheat sheet for common patterns and syntax changes.
- v3 → v4 syntax comparison
- Common gotchas
- Debugging tips
- Emergency rollback

### 4. [Project-Specific Migration](./tailwind-v4-project-specific-migration.md)
Customized migration plan for this portfolio project.
- Current configuration analysis
- Converted v4 configuration
- Component updates needed
- Testing checklist

## Quick Start

### Prerequisites
- Node.js 20+ (for migration tool)
- Backup your project
- Review breaking changes

### Automated Migration
```bash
# Create backup branch
git checkout -b migrate-tailwind-v4

# Run migration tool
bunx @tailwindcss/upgrade@latest

# Install v4 packages
bun add -D tailwindcss@next @tailwindcss/postcss@next

# Test
bun dev
```

### Manual Migration
See [project-specific guide](./tailwind-v4-project-specific-migration.md) for detailed steps.

## Key Changes Summary

| Aspect | v3 | v4 |
|--------|----|----|
| Config | `tailwind.config.js` | CSS with `@theme` |
| Import | `@tailwind base/components/utilities` | `@import "tailwindcss"` |
| Speed | Baseline | 5-100x faster |
| PostCSS | Multiple plugins | Single plugin |
| CSS Preprocessors | Supported | Not supported |

## Decision Points

### Should You Migrate Now?

**Yes if:**
- You want 5-100x faster builds
- You prefer CSS-based configuration
- You're starting a new project
- You have good test coverage

**Wait if:**
- You heavily use Sass/Less/Stylus
- You have complex v3 plugins
- You need to support old browsers (pre-2023)
- Your team isn't ready for the change

### Migration Timeline

1. **Phase 1** (1-2 hours): Run automated migration
2. **Phase 2** (2-4 hours): Fix breaking changes
3. **Phase 3** (1-2 hours): Test all components
4. **Phase 4** (ongoing): Optimize for v4 features

## Browser Support

Tailwind CSS v4 requires:
- Safari 16.4+ (March 2023)
- Chrome 111+ (March 2023)
- Firefox 128+ (July 2024)

## Resources

- [Official Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [Tailwind CSS Blog](https://tailwindcss.com/blog/tailwindcss-v4)
- [GitHub Discussions](https://github.com/tailwindlabs/tailwindcss/discussions)
- [Discord Community](https://tailwindcss.com/discord)

## Current Project Status

- **Current Version**: Tailwind CSS v3.4.17
- **Ready for Migration**: Yes
- **Estimated Time**: 2-4 hours
- **Risk Level**: Medium (due to shadcn/ui dependencies)

## Next Steps

1. Review all documentation files
2. Create a test branch
3. Run the migration tool
4. Test thoroughly
5. Deploy to staging first

## Notes

- Tailwind CSS v4 was released in January 2025
- It's a complete rewrite, not just an update
- The CSS-first approach is the future direction
- Performance gains are substantial and measurable

---

*Documentation created: December 2024*
*For: petruarakiss.com portfolio migration*