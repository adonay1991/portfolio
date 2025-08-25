# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Petru Arakiss's personal portfolio website - a technically sophisticated Next.js application showcasing 18+ years of expertise in AI systems, cloud architecture, and web development. The site emphasizes real-world experience over marketing hype, with custom analytics and performance optimizations.

## Essential Commands

```bash
# Development
bun dev              # Start development server with Turbopack
bun build            # Create production build
bun lint             # Run ESLint

# Database Operations
bun db:generate      # Generate Drizzle migrations from schema changes
bun db:push          # Push schema changes directly to database
bun db:studio        # Open Drizzle Studio for database management
bun db:migrate       # Run database migrations

# Supabase Local Development
bun supabase:start   # Start local Supabase stack
bun supabase:stop    # Stop Supabase services
bun supabase:status  # Check service status
```

## Architecture Overview

### Tech Stack
- **Framework**: Next.js 15 with App Router (React 19)
- **Runtime**: Bun (used exclusively - never use npm/yarn)
- **Database**: PostgreSQL via Supabase with Drizzle ORM
- **Styling**: Tailwind CSS with custom design system
- **3D Graphics**: Three.js with React Three Fiber
- **UI Components**: shadcn/ui with Radix UI primitives
- **Animations**: Framer Motion and GSAP

### Key Architectural Patterns

1. **Server-Client Component Split**: The app uses a clear separation with `layout.tsx` as server component and `layout.client.tsx` for client-side functionality (fonts, analytics).

2. **Dynamic Import Strategy**: Heavy components (3D graphics, animations) are dynamically imported for performance:
   ```typescript
   const ParticlesBackground = dynamic(() => import('@/components/ParticlesBackground'))
   const SectionTransition = dynamic(() => import('@/components/SectionTransition'))
   ```

3. **Custom Analytics System**: Self-built analytics in `src/lib/analytics/` tracking:
   - Page views and interactions
   - Form progress (multi-step tracking)
   - Blog engagement metrics
   - Heatmap data (mouse tracking)
   - Performance metrics (Web Vitals)

4. **Database Schema**: Located in `src/lib/db/schema.ts`, includes tables for:
   - `leads`: Visitor information and behavior
   - `events`: General event tracking
   - `form_submissions`: Complete form data
   - `interactions`: Heatmap tracking
   - `performance_metrics`: Web Vitals

5. **Content Management**: JSON-based content in `src/content/` with TypeScript types in `src/types/`

## Content & Voice Guidelines

### Writing Style
- **Pragmatic & honest**: Focus on what actually works in production
- **Experience-driven**: Include failures and lessons learned
- **Slightly irreverent**: Challenge AI hype when appropriate
- **Technical but accessible**: Deep expertise without unnecessary jargon
- **Specific metrics**: Use precise numbers (43.6% not 40%)

### Avoid
- Generic marketing language
- Perfect round numbers
- Repetitive technical terms
- Empty superlatives

### Include
- Specific anecdotes from real projects
- Parenthetical remarks showing thought process
- References to production vs demo reality
- Lessons learned from failures

## Critical Implementation Notes

1. **Performance Optimization**:
   - Device capability detection in `DeviceCapabilities` context
   - Adaptive loading based on device performance
   - Throttled analytics to prevent performance impact

2. **Font Loading**: Custom font strategy in `layout.client.tsx`:
   - Preloaded Google Fonts
   - Strategic subset loading
   - Fallback font stack

3. **3D Graphics**: Performance-aware Three.js implementation:
   - Simplified rendering on low-end devices
   - FPS monitoring
   - Automatic quality adjustment

4. **Form Tracking**: Multi-step form progress in `src/lib/analytics/formTracker.ts`:
   - Field-level tracking
   - Abandonment detection
   - Step completion metrics

5. **Blog System**: MDX-based with custom syntax highlighting:
   - Content in `src/content/blog/`
   - Metadata extraction
   - Reading time calculation

## Environment Configuration

Environment variables are validated using @t3-oss/env-nextjs in `src/env.mjs`:
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key
- `DATABASE_URL`: PostgreSQL connection string

## Testing Approach

Currently no automated tests are configured. When implementing tests:
1. Check for test configuration in package.json first
2. Consider the existing TypeScript strict mode as primary type safety
3. Focus on critical business logic in analytics and form handling

## Common Development Tasks

### Adding New Blog Posts
1. Create MDX file in `src/content/blog/`
2. Include metadata (title, date, author, tags)
3. Follow content voice guidelines

### Modifying Analytics
1. Schema changes in `src/lib/db/schema.ts`
2. Run `bun db:generate` then `bun db:push`
3. Update tracking logic in `src/lib/analytics/`

### Adding UI Components
1. Use shadcn/ui CLI when possible: `bunx shadcn@latest add [component]`
2. Place in `src/components/ui/`
3. Follow existing component patterns

### Performance Optimization
1. Check `DeviceCapabilities` context for adaptive loading
2. Use dynamic imports for heavy components
3. Monitor with custom performance metrics

## Project Philosophy

This codebase prioritizes:
- Real-world production readiness over demos
- Specific metrics and evidence over claims
- Performance on real devices
- Self-built solutions where they add value (analytics)
- Pragmatic technology choices