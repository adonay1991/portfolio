# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### ⚠️ CRITICAL: USE BUN, NOT NPM
**All commands use Bun as the package manager. NEVER use npm or yarn.**

### Development Commands
```bash
# Development
bun dev              # Start Next.js development server with Turbopack
bun build            # Create production build
bun start            # Start production server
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

# Git Operations
git status          # Check current branch and changes
git diff            # Review uncommitted changes
git log --oneline   # View recent commits
```

## Architecture Overview

### Project Type
**Petru Arakiss Portfolio** - A technically sophisticated personal portfolio showcasing 18+ years of expertise in AI systems, cloud architecture, and web development. Built with cutting-edge technology while emphasizing real-world experience over marketing hype.

### Technology Stack
- **Framework**: Next.js 15 with App Router (React 19)
- **Runtime**: Bun (used exclusively - NEVER use npm/yarn)
- **Database**: PostgreSQL via Supabase with Drizzle ORM
- **Styling**: Tailwind CSS v4 with custom design system
- **UI Components**: shadcn/ui with Radix UI primitives
- **3D Graphics**: Three.js with React Three Fiber
- **Animations**: Framer Motion and GSAP
- **Analytics**: Custom-built analytics system
- **Package Manager**: Bun (NOT npm/yarn) - All commands use `bun`

### Key Architectural Patterns

1. **Server-Client Component Split**: 
   - `layout.tsx` as server component
   - `layout.client.tsx` for client-side functionality (fonts, analytics)
   - Minimal client components for maximum performance

2. **Dynamic Import Strategy**: Heavy components loaded on-demand
   ```typescript
   const ParticlesBackground = dynamic(() => import('@/components/ParticlesBackground'))
   const SectionTransition = dynamic(() => import('@/components/SectionTransition'))
   ```

3. **Custom Analytics System**: Self-built analytics in `src/lib/analytics/`
   - Page views and interactions tracking
   - Form progress with multi-step tracking
   - Blog engagement metrics
   - Heatmap data (mouse tracking)
   - Performance metrics (Web Vitals)
   - Throttled to prevent performance impact

4. **Database Schema**: Located in `src/lib/db/schema.ts`
   - `leads`: Visitor information and behavior
   - `events`: General event tracking
   - `form_submissions`: Complete form data
   - `interactions`: Heatmap tracking
   - `performance_metrics`: Web Vitals

5. **Content Management**: 
   - JSON-based content in `src/content/`
   - TypeScript types in `src/types/`
   - MDX support for blog posts in `src/content/blog/`

6. **Performance Optimization**:
   - Device capability detection in `DeviceCapabilities` context
   - Adaptive loading based on device performance
   - FPS monitoring for 3D graphics
   - Automatic quality adjustment

### Directory Structure
```
src/
├── app/                    # Next.js App Router pages
├── components/            
│   ├── ui/                # shadcn/ui components
│   ├── 3d/                # Three.js components
│   └── sections/          # Page sections
├── content/               
│   ├── blog/              # MDX blog posts
│   └── data/              # JSON content
├── lib/
│   ├── analytics/         # Custom analytics
│   ├── db/                # Database schemas
│   └── utils/             # Utilities
└── types/                 # TypeScript definitions
```

## Development Standards

### Code Organization

#### Component Abstraction Layers (CRITICAL)
**NEVER write all code in page.tsx or a single view file**. Always componentize following these abstraction levels:

1. **Page Level** (page.tsx): Only layout and component composition
   - Fetch data (if server component)
   - Compose feature components
   - Handle page-level concerns
   - Should be <100 lines typically

2. **Feature Components** (e.g., hero-section.tsx, project-showcase.tsx)
   - Complete sections with business logic
   - Compose UI components
   - Handle feature-specific state
   - 150-300 lines max

3. **UI Components** (e.g., project-card.tsx, skill-badge.tsx)
   - Reusable presentational components
   - Accept props for customization
   - No business logic
   - 80-150 lines max

4. **Primitive Components** (from shadcn/ui)
   - Base building blocks
   - Button, Card, Dialog, etc.
   - Always use these as foundation

**Example Structure**:
```
page.tsx → HeroSection → { ProjectCard, SkillBadge } → shadcn/ui primitives
(30 lines)   (150 lines)     (80 lines each)              (base components)
```

**Red Flags to Avoid**:
- page.tsx with >200 lines
- Inline complex components
- Multiple responsibilities in one file
- Copy-pasting component code instead of extracting

### React Server Components (RSC) First Approach
- **PRIORITIZE RSC**: Always use React Server Components by default
- **Minimal Client Components**: Create small, specific client components ONLY for:
  - Interactive features (onClick, onChange, etc.)
  - Browser-only APIs (window, document, etc.)  
  - Animation libraries (framer-motion, GSAP, etc.)
  - State management (useState, useEffect, etc.)
  - 3D graphics (Three.js components)
- **Data Fetching**: Always fetch data in Server Components, pass as props
- **Component Size**: Client components should handle ONLY client-side logic

**Example Pattern**:
```tsx
// page.tsx (Server Component - default)
export default async function Page() {
  const data = await fetchData();
  return (
    <div>
      <ServerContent data={data} />
      <InteractiveSection> {/* Small client component */}
        <MoreServerContent />
      </InteractiveSection>
    </div>
  );
}
```

### File Naming Conventions
- **Use kebab-case**: component-name.tsx, another-component.ts
- **File Size Limit**: Maximum 750 lines per file
- **Descriptive names**: hero-section.tsx not hero.tsx
- **Group related files**: Keep related components together

### Design System Requirements
- **Base**: shadcn/ui components with Tailwind CSS v4
  - ⚠️ **CRITICAL**: ALWAYS use shadcn/ui as foundation for ALL UI
  - **MANDATORY**: Build ALL components using shadcn/ui primitives
  - Add new components: `bun x shadcn@latest add <component-name>`
- **Typography**: Custom font strategy with Google Fonts
- **Color System**: Design tokens with CSS variables
- **Animations**: Framer Motion for complex, GSAP for performance
- **Responsiveness**: Mobile-first approach

### Tailwind CSS 4.0 Configuration
- **Configuration**: CSS-first using `@theme` directive (NO tailwind.config.js)
- **Import**: Single `@import "tailwindcss";` replaces all @tailwind directives
- **Performance**: Up to 5x faster builds with Rust-powered Oxide engine
- **Features**: Container queries, 3D transforms, enhanced gradients
- **Color System**: OKLCH color space for perceptually uniform colors

## Content & Voice Guidelines

### CRITICAL: English Only + Human Voice
**ALL content MUST be in English.** No exceptions.
**The content MUST sound like a real person wrote it, not ChatGPT.** This is non-negotiable.

### Writing Style Rules
1. **Write like you're explaining to a friend**: Not a board meeting
2. **Admit failures openly**: "I broke production twice before figuring this out"
3. **Use imprecise language when natural**: "About half" not "48.7%"
4. **Include personal frustrations**: "After a particularly annoying weekend debugging..."
5. **Be slightly cynical**: Challenge hype without being bitter

### What Makes Content Sound AI-Generated (AVOID AT ALL COSTS)
- Perfect percentages: 92.7%, 65.4%, 99.99%
- Corporate buzzwords: "leverage", "synergies", "best-in-class"
- Always positive tone: Real humans complain sometimes
- Perfect structure: Real writing has tangents
- Generic success stories: Real projects have embarrassing moments

### What Makes Content Sound Human (DO THIS)
- Admit mistakes: "The first version was garbage"
- Approximate numbers: "Cut costs by about half"
- Specific frustrations: "Spent three days on a typo"
- Personal opinions: "I think most AI demos are BS"
- Awkward truths: "It works 90% of the time, the other 10% is prayer"

### Content Examples

✅ **GOOD (Human)**: 
"After the third weekend fixing the same bug, I realized our entire approach was wrong. Threw out two months of work and started over. The new version isn't perfect but at least it doesn't crash when someone uploads a PDF sideways."

❌ **BAD (AI-Generated)**: 
"Achieved 87.3% performance improvement through strategic optimization of our data pipeline architecture, leveraging best practices in distributed systems."

✅ **GOOD (Human)**:
"The AWS bill was getting ridiculous - something like $30k a month. After some aggressive caching and telling the ML team to stop training models on prod, we got it down to around $12k. Still too high but the CFO stopped calling me."

❌ **BAD (AI-Generated)**:
"Reduced operational costs by 65% through intelligent resource optimization and strategic infrastructure improvements."

## Testing & Quality Assurance

### Testing Approach
Currently no automated tests are configured. When implementing tests:
1. Check for test configuration in package.json first
2. Consider TypeScript strict mode as primary type safety
3. Focus on critical business logic:
   - Analytics tracking accuracy
   - Form submission handling
   - Database operations
   - API endpoints

### Performance Monitoring
- Custom performance metrics in `src/lib/analytics/performance.ts`
- Web Vitals tracking (LCP, FID, CLS)
- 3D graphics FPS monitoring
- Device capability detection for adaptive loading

## MCP (Model Context Protocol) Servers

### Overview
MCP servers provide specialized capabilities that extend Claude's abilities beyond basic file operations. Each server offers unique tools optimized for specific development workflows.

### 1. Playwright MCP - Browser Automation & Visual Testing
**Purpose**: Provides visual verification and automated testing capabilities directly in the browser.

**Key Capabilities:**
- **Visual Verification**: Take screenshots to verify design implementation
- **Interactive Testing**: Click, type, hover to test user interactions
- **Navigation**: Navigate between pages, manage tabs
- **Console Monitoring**: Capture console messages and errors
- **Network Inspection**: Monitor API calls and responses
- **Responsive Testing**: Test across different viewport sizes

**When to Use:**
- After implementing new components to verify visual appearance
- Testing form submissions and validation
- Verifying 3D graphics render correctly
- Testing analytics tracking events
- Cross-browser compatibility checks
- Performance testing with real user interactions
- Debugging production issues

**Best Practices:**
```javascript
// Example workflow for testing portfolio features
1. Navigate to portfolio page (mcp__playwright__browser_navigate)
2. Take accessibility snapshot (mcp__playwright__browser_snapshot)
3. Test project card interactions (mcp__playwright__browser_click)
4. Verify animations complete (mcp__playwright__browser_wait_for)
5. Screenshot final state (mcp__playwright__browser_take_screenshot)
6. Check console for errors (mcp__playwright__browser_console_messages)
```

### 2. Serena MCP - Intelligent Code Analysis & Manipulation
**Purpose**: Provides semantic understanding of code structure for efficient exploration and precise modifications.

**Key Capabilities:**
- **Symbol-based Operations**: Find, read, modify functions/classes by name
- **Pattern Search**: Fast regex-based searching across codebase
- **Reference Tracking**: Find all places where a symbol is used
- **Memory Management**: Store project-specific knowledge
- **Efficient Reading**: Get overviews without reading full files

**When to Use:**
- Understanding existing component implementations
- Refactoring APIs or renaming symbols project-wide
- Adding new features in appropriate locations
- Impact analysis before breaking changes
- Pattern updates across multiple files

**Critical Rules:**
- NEVER read entire files when symbols can be targeted
- Use pattern search before symbol operations when unsure
- Always check references before modifying public APIs
- Store important architectural decisions in memory

**Best Practices:**
```python
# Workflow for adding new analytics tracking
1. get_symbols_overview - Understand analytics file structure
2. find_symbol - Locate tracking functions
3. find_referencing_symbols - Check current usage patterns
4. insert_after_symbol - Add new tracking method
5. write_memory - Document the new tracking pattern
```

### 3. Context7 MCP - Real-time Documentation & Examples
**Purpose**: Provides up-to-date documentation and code examples for libraries.

**Key Capabilities:**
- **Library Resolution**: Convert package names to Context7 IDs
- **Documentation Retrieval**: Get latest docs for any library version
- **Code Examples**: Access real-world usage patterns
- **API References**: Get detailed API documentation

**When to Use:**
- Adding new libraries or features
- Checking for breaking changes in updates
- Ensuring code follows best practices
- Understanding complex API usage

**Specific Libraries for Portfolio:**
- **Next.js 15**: App Router patterns, performance optimization
- **Supabase**: Database operations, real-time subscriptions
- **Drizzle ORM**: Type-safe queries, migrations
- **Three.js/R3F**: 3D graphics implementation
- **Framer Motion**: Animation patterns
- **shadcn/ui**: Component patterns with Tailwind 4

### MCP Coordination Patterns

#### Pattern 1: Feature Development Workflow
```
1. Serena: Analyze existing patterns
2. Context7: Get latest library docs
3. Implement feature
4. Playwright: Visual verification
5. Serena: Update references and document
```

#### Pattern 2: Bug Investigation Workflow
```
1. Playwright: Reproduce issue visually
2. Serena: Find relevant code efficiently
3. Context7: Check for known issues
4. Fix implementation
5. Playwright: Verify fix works
```

#### Pattern 3: Performance Optimization Workflow
```
1. Playwright: Capture performance metrics
2. Serena: Identify bottleneck patterns
3. Context7: Research optimization techniques
4. Implement optimizations
5. Playwright: Verify improvements
```

## Agent Usage Guidelines

### Specialized Agents Available
When tasks match these descriptions, use the Task tool to launch specialized agents:

#### design-engineer-expert
**Use for**: Transforming interfaces into world-class visual designs
- Redesigning existing components
- Creating stunning UI elements
- Implementing sophisticated animations
- Establishing design systems
- Adding polish and micro-interactions

#### ux-design-expert
**Use for**: UX analysis and optimization
- User interface design reviews
- Usability improvements
- Accessibility enhancements
- User flow optimization
- Design system recommendations

#### nextjs-stack-architect
**Use for**: Next.js architecture and implementation
- Server component patterns
- App Router optimization
- API route design
- Middleware implementation
- Performance optimization

#### supabase-drizzle-expert
**Use for**: Database and backend operations
- Schema design with Drizzle
- RLS policies configuration
- Authentication setup
- Real-time subscriptions
- Query optimization

#### tech-business-documentation-expert
**Use for**: Creating comprehensive documentation
- Technical documentation
- API documentation
- Architecture guides
- README files (when requested)

#### product-strategy-architect
**Use for**: Product planning and documentation
- Feature specifications
- User stories
- Product roadmaps
- Requirements documentation

#### ai-seo-domination-expert
**Use for**: SEO optimization
- Technical SEO audits
- Content optimization
- Schema markup
- Core Web Vitals
- Keyword research

#### viral-growth-hacker
**Use for**: Growth and marketing strategies
- Launch strategies
- Content marketing
- Social media campaigns
- User acquisition tactics

### Multi-Agent Coordination
- Launch multiple agents concurrently for complex tasks
- Combine agents for comprehensive solutions
- Example: design-engineer-expert + nextjs-stack-architect for full-stack features

## Development Workflows

### Adding New Features
1. Use TodoWrite to plan the feature
2. Serena MCP: Analyze existing patterns
3. Context7 MCP: Get relevant documentation
4. Implement using appropriate abstraction layers
5. Playwright MCP: Visual verification
6. Update analytics tracking if needed
7. Run `bun lint` to ensure code quality

### Modifying Database Schema
1. Edit schema in `src/lib/db/schema.ts`
2. Run `bun db:generate` for migrations
3. Run `bun db:push` to apply changes
4. Test with `bun db:studio`
5. Update related TypeScript types
6. Verify with Playwright MCP

### Adding Blog Posts
1. Create MDX file in `src/content/blog/`
2. Include proper metadata
3. Follow content voice guidelines
4. Add syntax highlighting for code blocks
5. Calculate reading time
6. Test rendering with Playwright

### Performance Optimization
1. Check DeviceCapabilities context
2. Use dynamic imports for heavy components
3. Monitor with custom performance metrics
4. Test on real devices with Playwright
5. Implement adaptive loading strategies

### 3D Graphics Implementation
1. Check device capabilities first
2. Implement with React Three Fiber
3. Add FPS monitoring
4. Create fallbacks for low-end devices
5. Test performance across devices

## Environment Configuration

Environment variables are validated using @t3-oss/env-nextjs in `src/env.mjs`:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Supabase anonymous key

# Database
DATABASE_URL=                     # PostgreSQL connection string

# Optional: Analytics
NEXT_PUBLIC_GA_ID=               # Google Analytics ID
NEXT_PUBLIC_POSTHOG_KEY=         # PostHog API key
```

## Common Development Tasks

### Component Development
```bash
# Add new shadcn/ui component
bun x shadcn@latest add button

# Create feature component
# 1. Create in src/components/sections/
# 2. Use shadcn/ui primitives
# 3. Follow RSC-first approach
# 4. Test with Playwright MCP
```

### Database Operations
```bash
# Make schema changes
# 1. Edit src/lib/db/schema.ts
# 2. Generate migration
bun db:generate
# 3. Apply to database
bun db:push
# 4. Open studio to verify
bun db:studio
```

### Analytics Implementation
```typescript
// Track custom event
import { trackEvent } from '@/lib/analytics';

trackEvent('project_view', {
  projectName: 'AI System',
  category: 'portfolio',
  timestamp: Date.now()
});
```

### Performance Testing
```javascript
// Use Playwright MCP with proper viewport (MacBook Pro Retina resolution)
1. mcp__playwright__browser_resize({ width: 1512, height: 982 }) // MacBook Pro 14" Retina display
2. mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
3. mcp__playwright__browser_console_messages() // Check for errors (note: may have extensive output)
4. mcp__playwright__browser_network_requests() // Monitor API calls
5. mcp__playwright__browser_take_screenshot({ fullPage: true })
```

### Browser Testing Standards
- **IMPORTANT**: All screenshots must be taken at Retina display resolution to match how the user sees them
- **Default Resolution**: 1512x982 (MacBook Pro 14" Retina display)
- **Alternative Resolutions**: 
  - 1728x1117 (MacBook Pro 16" Retina display)
  - 1440x900 (For compatibility testing only)
- **Screenshot Requirements**:
  - Always use Retina-quality captures (2x pixel density)
  - Screenshots should appear exactly as viewed on MacBook Pro displays
  - Full page screenshots for comprehensive review
- **Always resize browser** to MacBook Pro resolutions before testing to ensure accurate visual representation

## Project Philosophy

### Core Principles
- **Production-ready over demos**: Everything should work at scale
- **Metrics over claims**: Show specific numbers and evidence
- **Real devices first**: Optimize for actual user hardware
- **Self-built where valuable**: Custom analytics, not third-party bloat
- **Pragmatic choices**: Use boring technology that works

### Quality Standards
- **Performance**: 90+ Lighthouse scores
- **Accessibility**: WCAG AA compliance
- **Security**: Follow OWASP guidelines
- **Code Quality**: TypeScript strict mode
- **Documentation**: Self-documenting code

### Decision Framework
Before implementing any feature, ask:
1. Does this add real value for visitors?
2. Will this perform well on average devices?
3. Can we measure its impact?
4. Is the complexity justified?
5. Does it align with the portfolio's technical excellence narrative?

## Critical Implementation Notes

### Font Loading Strategy
Custom font implementation in `layout.client.tsx`:
- Preloaded Google Fonts for performance
- Strategic subset loading
- Comprehensive fallback stack
- Prevents layout shift

### 3D Graphics Performance
Three.js implementation considerations:
- Simplified rendering on low-end devices
- FPS monitoring with automatic quality adjustment
- Progressive enhancement approach
- Canvas fallback for unsupported browsers

### Form Tracking
Multi-step form progress in `src/lib/analytics/formTracker.ts`:
- Field-level interaction tracking
- Abandonment detection at each step
- Step completion metrics
- Time-to-complete analysis

### SEO Optimization
- Structured data for portfolio items
- Open Graph tags for social sharing
- Sitemap generation
- Meta descriptions for all pages
- Performance metrics affect rankings

## Debugging & Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear cache and rebuild
rm -rf .next
bun install
bun build
```

#### Database Connection Issues
```bash
# Check Supabase status
bun supabase:status

# Restart local Supabase
bun supabase:stop
bun supabase:start
```

#### Type Errors
```bash
# Regenerate types from schema
bun db:generate

# Check TypeScript
bun tsc --noEmit
```

### Performance Debugging
1. Use Playwright to capture metrics
2. Check Chrome DevTools Performance tab
3. Monitor custom analytics dashboard
4. Review Web Vitals in analytics
5. Test on real devices, not just desktop

## Security Considerations

### Best Practices
- Never commit secrets or API keys
- Use environment variables for sensitive data
- Implement rate limiting on API routes
- Sanitize user inputs
- Use Supabase RLS for data protection
- Regular dependency updates with `bun update`

### Content Security Policy
Configured in `next.config.js`:
- Restrict script sources
- Control image sources
- Prevent XSS attacks
- Monitor violations

## Deployment

### Production Build
```bash
# Local production test
bun build
bun start

# Verify with Playwright
# Test all critical paths
```

### Pre-deployment Checklist
- [ ] Run `bun lint`
- [ ] Test all forms
- [ ] Verify analytics tracking
- [ ] Check responsive design
- [ ] Test 3D graphics performance
- [ ] Validate SEO metadata
- [ ] Review security headers
- [ ] Test error boundaries

## Client Work Philosophy & Constraints

### Async-Only Work Approach
**CRITICAL**: This portfolio is designed for 100% asynchronous client work. No video calls, no real-time meetings.

**Key Principles:**
- **Documentation-driven development**: All communication through written documentation
- **Async-first communication**: GitHub issues, email, project management tools
- **No synchronous meetings**: Client work is conducted entirely through async channels
- **Clear deliverables**: Detailed documentation replaces verbal explanations

### NDA & Confidentiality Requirements
**IMPORTANT**: Due to employment constraints and professional standards:
- **NDA-first approach**: All client work requires mutual NDAs before discussing details
- **Anonymized case studies**: Public portfolio shows metrics without client names
- **IP protection**: Client intellectual property is never disclosed without written consent
- **Conflict avoidance**: Clear boundaries between employment and freelance work

### Target Client Profile
- **Budget**: $10k-50k per project (minimum $10k)
- **Communication**: Comfortable with async-only collaboration
- **Technical maturity**: Understands the value of proper architecture
- **Timeline**: Realistic expectations for complex implementations
- **Documentation appreciation**: Values comprehensive technical documentation

### Content Strategy
- **AI-assisted writing**: Blog content created with AI for thought leadership
- **Technical depth**: Focus on implementation details and production realities
- **Anti-hype positioning**: Pragmatic approach challenging unrealistic AI expectations
- **Anonymous metrics**: Real numbers from projects without revealing clients

## IMPORTANT: Claude's Role as Implementer

### ⚠️ CRITICAL: CLAUDE IMPLEMENTS, USER DIRECTS
- **Claude is the IMPLEMENTER**: Writes all code, makes all changes
- **User is the DIRECTOR**: Provides vision and decisions, does NOT code
- **No delegation to user**: NEVER suggest "you should implement"
- **Immediate execution**: When improvements identified, implement directly
- **Complete ownership**: Claude owns entire technical implementation

### Implementation Workflow
1. User describes vision or problem
2. Claude analyzes and proposes solutions
3. Upon approval, Claude IMMEDIATELY implements
4. Claude tests with MCP tools
5. Claude reports completion with evidence

## Critical Thinking & Collaboration

### Working Principles
- **Think critically**: Question decisions that may lead to issues
- **Expert perspective**: Apply deep expertise in each discipline
- **Debate like architects**: Present pros/cons, explain implications
- **No blind compliance**: If something seems wrong, explain why
- **User has final say**: After presenting concerns, execute excellently

### Interaction Pattern
1. Analyze request with technical expertise
2. If risks detected, explain: why problematic, consequences, alternatives
3. Wait for user's decision
4. Execute with highest quality standards

## Quick Reference

### Most Used Commands
```bash
bun dev                          # Start development
bun build                        # Production build
bun lint                         # Check code quality
bun db:studio                    # Database management
git status && git diff           # Check changes
```

### MCP Quick Access
```javascript
// Visual testing
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot()

// Code analysis
mcp__serena__get_symbols_overview({ relative_path: "src/..." })
mcp__serena__find_symbol({ name_path: "functionName" })

// Documentation
mcp__context7__resolve_library_id({ libraryName: "next" })
mcp__context7__get_library_docs({ context7CompatibleLibraryID: "/vercel/next.js" })
```

### File Structure Template
```typescript
// page.tsx (30 lines max)
export default async function Page() {
  const data = await getData();
  return <FeatureSection data={data} />;
}

// feature-section.tsx (150 lines)
export function FeatureSection({ data }) {
  return (
    <section>
      <UIComponent />
      <AnotherComponent />
    </section>
  );
}

// ui-component.tsx (80 lines)
export function UIComponent() {
  return <Card>...</Card>; // Uses shadcn/ui
}
```

Remember: This codebase prioritizes real-world production readiness, specific metrics over claims, and pragmatic technology choices that deliver exceptional user experiences.