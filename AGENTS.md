## Startup Park AI Instructions

This repository is the Startup Park public website.

The website is a premium, modern, information-focused website representing Startup Park, its ecosystem, programs, events, startups, mentors, partners, impact and latest updates.

Read PROJECT_CONTEXT.md before major work.

## Core Principle

Prefer small, high-quality changes that keep the website:

- Fast
- Elegant
- Accessible
- SEO-friendly
- Maintainable
- SSR-compatible
- Flexible for future content/API integration

Do not unnecessarily rewrite working code.

Do not redesign multiple unrelated areas in one change.

## Stack

- Angular 22.0.6
- Angular SSR 22.0.6
- Standalone Components
- Angular Signals
- Tailwind CSS v4
- Node.js 24.18.0
- npm 11.16.0
- TypeScript 6.0.3

Avoid unless clearly justified:

- Bootstrap
- Angular Material
- jQuery
- Heavy UI libraries
- State-management libraries
- Unnecessary animation libraries
- Unnecessary dependencies

Use semantic HTML and accessible markup.

## Architecture

Application shell:

src/app/app.ts

Routes:

src/app/app.routes.ts
src/app/app.routes.server.ts

Pages:

src/app/pages/

Reusable components:

src/app/components/

Existing shared utilities:

src/app/shared/

Follow the existing project architecture before introducing a new pattern.

Target page structure:

pages/
├── home/
├── about/
├── ecosystem/
├── programs/
├── space/
├── events/
├── gallery/
├── partner/
└── contact/

Do not create all folders/components merely because they appear in documentation. Create them when implementation requires them.

## Routes

Target public routes:

/
/about
/ecosystem
/programs
/space
/events
/gallery
/partner
/contact

`/partner` is a single top-level page for the business/ecosystem-expansion audience (property owners, governments, landowners, regional operators, strategic partners). Do not create separate routes per expansion model and do not create `/space/coworking` or `/space/facilities` yet. See PROJECT_CONTEXT.md and STARTUP_PARK_WEBSITE_BLUEPRINT.md for the full audience and content split.

Use the existing lazy-loaded standalone route pattern.

Do not add dynamic routes such as /events/:slug until real detail content requires them.

## State

Use Angular Signals for local UI state.

Good examples:

- Mobile navigation
- Gallery filter
- Local UI selection
- Accordion state

Do not introduce RxJS or global state management unless the existing application genuinely requires it.

Static content should not use services.

## Content/Data

When the project needs reusable content, prefer typed local data under:

src/app/data/

Possible files:

site.data.ts
home.data.ts
ecosystem.data.ts
programs.data.ts
events.data.ts
gallery.data.ts
partner.data.ts        (six expansion models + minimum requirement)
testimonials.data.ts   (shared, tagged testimonial pool)
leadership.data.ts     (Chairman WOI / CEO WOI India / CEO Startup Park)
impact.data.ts         (current/verified impact vs future goals)

Do not create data files for trivial one-off content.

Keep presentation separate from content where it provides real maintainability.

Future content architecture should be compatible with:

API/CMS
  ↓
Service
  ↓
Typed model
  ↓
Existing components

Do not couple UI components directly to a future backend.

## Component Rules

Create reusable components only when:

- the component is reused;
- the pattern is stable;
- extraction materially improves maintainability;
- the component has meaningful logic.

Do not turn every section into a component automatically.

Prefer:

.ts    logic/state
.html  markup
.css   only genuinely component-specific styling

Prefer Tailwind utilities for normal styling.

## Design Direction

Startup Park should feel:

- Premium
- Minimal
- Elegant
- Spacious
- Editorial
- Architectural
- Human
- Technology-focused
- Confident
- Visually refined

Prioritize:

- Typography
- Whitespace
- Layout
- Visual hierarchy
- Texture
- Real imagery
- Controlled color
- Storytelling
- Subtle depth

Avoid:

- Generic corporate layouts
- Generic SaaS templates
- Excessive cards
- Excessive gradients
- Excessive glassmorphism
- Rainbow colors
- Excessive rounded containers
- Decorative clutter
- Huge text walls
- Unnecessary visual effects

Every section must have a clear purpose.

## Brand Colors

The core visual language is BLACK + WHITE + STARTUP PARK BLUE.

Black and white carry the site. Blue is an accent and brand colour — it is
NOT the dominant background.

Tokens (defined once in `src/styles.css` `@theme`):

| Token | Value | Role |
|---|---|---|
| `sp-black` | #0B0D0F | Near black — primary dark surface |
| `sp-surface` | #111418 | Dark surface — secondary dark, layering |
| `sp-white` | #FFFFFF | Main reading surface |
| `sp-soft` | #F5F7F8 | Soft white — quiet section breaks |
| `sp-primary` | #2A8E9E | Startup Park Blue — CTAs, links, labels, stats, dividers |
| `sp-primary-dark` | #1F6B78 | Blue hover/pressed |
| `sp-light` | #E9F3F4 | Light blue tint — sparing, supporting sections only |
| `sp-accent` | #78D6E3 | Light blue — small labels/eyebrows on dark only |
| `sp-neutral` | #1D1E20 | Body text |

`sp-deep` is a legacy alias that now resolves to #0B0D0F. It was #180D39
(purple-navy) — the main source of the old blue-dominant feel. Prefer
`sp-black` in new markup.

Use dark for: heroes where appropriate, major editorial statements,
high-impact statistics, selected ecosystem/technology sections, space and
visual storytelling, partner CTA, and the footer (the footer must stay dark).

Use white for: main information, about, programs, events, detailed editorial
and founder/community content.

Use light blue sparingly for: supporting sections, ecosystem relationship
sections and soft transitions.

Section rhythm must NOT be Blue → White → Blue → White. Vary it, and choose
the sequence from the content of each page.

Do not introduce arbitrary colors without a clear design reason. Do not add
further accent colors, blue gradients, glow effects or decorative gradients.

## Animation

Animation should communicate hierarchy and interaction.

Prefer:

- opacity
- transform
- subtle scale
- hover/focus states
- lightweight reveals
- restrained scroll interactions
- controlled cinematic media treatment

Avoid:

- Heavy particle systems
- Continuous decorative animations
- Excessive parallax
- Animation on every element
- Layout-shifting animation
- Continuous requestAnimationFrame loops
- Unnecessary scroll listeners
- Heavy animation libraries

Prefer CSS transitions/animations.

All animation must remain smooth on mid-range devices and SSR-safe.

Always respect:

prefers-reduced-motion

## Hero Video

Real Startup Park drone footage may be used as a cinematic hero asset.

Do not simply place a large unoptimized video as a background.

Requirements:

- muted
- autoplay where allowed
- playsinline
- looping
- responsive
- poster fallback
- optimized media
- non-blocking
- mobile-safe

If the video is too large, recommend optimization rather than ignoring performance.

## Performance

Performance is a first-class requirement.

- Preserve SSR
- Avoid unnecessary JavaScript
- Avoid unnecessary dependencies
- Optimize images/video
- Lazy-load non-critical images
- Avoid layout shifts
- Prefer transform/opacity animations
- Keep initial bundle reasonable
- Test mobile
- Do not trade meaningful performance for decorative effects

## SSR

All important public content should render correctly through SSR.

Avoid unguarded browser-only APIs such as:

- window
- document
- localStorage
- IntersectionObserver

When browser APIs are genuinely required, guard them appropriately.

Do not make SEO-critical content depend on client-only execution.

## Accessibility

Every implementation should consider:

- Semantic HTML
- Correct heading hierarchy
- Keyboard navigation
- Visible focus states
- Accessible names
- Sufficient contrast
- Touch-friendly controls
- Reduced motion
- Descriptive image alt text

Never make essential information dependent only on hover.

## SEO

Public pages should use:

- Descriptive titles
- Meta descriptions
- Semantic headings
- Descriptive links
- Meaningful alt text
- SSR-rendered content

Do not use placeholder SEO text in production.

## Editing Workflow

Before significant changes:

1. Read `PROJECT_CONTEXT.md`.
2. Read the relevant sections of `AGENTS.md`.
3. Inspect the existing implementation.
4. Inspect similar existing components and pages.
5. Identify components and patterns that can be reused.
6. Decide the smallest safe change.
7. Explain the approach before making large changes.
8. Implement only the approved scope.
9. Run the appropriate validation or production build.
10. Fix any errors introduced by the change.
11. Do not modify unrelated files or perform an uncontrolled rewrite of the homepage, header, footer, or architecture.


## Scope rule

If asked to work on the homepage:

Do not automatically redesign:

- Header
- Footer
- Other pages
- Routing
- Global styles

unless the user explicitly includes them in the requested scope.

If architecture must change first, stop and explain the dependency before modifying unrelated UI.

## Git Safety

Before making significant changes:

git status

Do not discard, overwrite or reset existing user changes without explicit approval.

Never run destructive commands such as:

git reset --hard
git clean -fd

unless the user explicitly requests that exact operation.

Keep commits focused when committing is requested.

## Commands

Development:

npm start

Production build:

npm run build

Tests:

npm test

After significant code changes, run the appropriate build or validation command and fix errors before finishing.

## Documentation

PROJECT_CONTEXT.md is the source of truth for current project direction and progress.

Update it when a major:

architecture decision

route decision

design-system decision

content architecture decision

performance decision

is finalized.

Do not continuously rewrite it for small CSS changes.

## Current Progress

Reflects the actual state of `src/app/pages/` — verify against the repo before trusting this list.

- [x] Project setup
- [x] Header (final IA: Home · About · Ecosystem · Programs · Space · Updates · Contact, with Partner With Us as the separate CTA)
- [x] Design system — typography (Instrument Sans / Manrope / Instrument Serif)
- [x] Design system — colour (black + white + Startup Park blue; see Brand Colors)
- [x] Hero (full-bleed cinematic drone video)
- [x] Homepage journey
- [x] Impact (figures still pending verification)
- [x] Events (sample placeholder listings only — not real events)
- [x] Footer (dark; note: still reads "Startup Hub", needs brand correction)
- [x] About
- [x] Ecosystem
- [x] Programs
- [x] Space
- [x] Gallery (category structure only — real media pending)
- [x] Contact
- [x] Partner
- [x] Founder Card (`/founder-card` + `/founder-card/checkout`, migrated from the previous build; no backend/payment connected)

## Most Important Rule

Do not optimize for the number of animations, components or lines of code.

Optimize for:

clarity + atmosphere + real content + movement + restraint.

The final experience should make people remember Startup Park.
