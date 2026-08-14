# Startup Park Application Architecture

## Goal

Keep the Angular application simple, flexible and maintainable for a premium public information website.

Technology:

- Angular 22
- Angular SSR
- Standalone Components
- Angular Signals
- Tailwind CSS v4

Do not over-engineer.

## Target Structure

src/app/
├── components/
│   ├── header/
│   ├── footer/
│   ├── ui/
│   │   ├── button/
│   │   ├── section-heading/
│   │   ├── media-frame/
│   │   └── reveal/
│   └── sections/
│       ├── hero/
│       ├── impact/
│       ├── ecosystem-preview/
│       ├── founder-journey/
│       ├── park-preview/
│       ├── updates-preview/
│       └── final-cta/
│
├── pages/
│   ├── home/
│   ├── about/
│   ├── ecosystem/
│   ├── programs/
│   ├── Space/
│   ├── facilities/
│   ├── events/
│   ├── gallery/
│   └── contact/
│
├── data/
│   ├── site.data.ts
│   ├── home.data.ts
│   ├── ecosystem.data.ts
│   ├── programs.data.ts
│   ├── facilities.data.ts
│   ├── events.data.ts
│   └── gallery.data.ts
│
├── models/
│   ├── event.model.ts
│   ├── facility.model.ts
│   └── gallery.model.ts
│
├── services/
│   └── only-real-application-services/
│
├── app.ts
├── app.html
├── app.css
├── app.config.ts
├── app.config.server.ts
├── app.routes.ts
└── app.routes.server.ts

## Important

Do not create every proposed folder immediately.

Create a folder/component only when:

- it has a real use;
- the implementation needs it;
- reuse justifies it.

Avoid architecture for architecture's sake.

## Route Map

/
├── /about
├── /ecosystem
├── /programs
├── /coworking
├── /facilities
├── /events
├── /gallery
└── /contact

Use the existing Angular standalone lazy-loading approach.

Future dynamic routes are allowed only when needed:

/events/:slug
/programs/:slug
/facilities/:slug

Do not build dynamic detail routes prematurely.

## Current-to-Target Migration

### Current:

pages/
├── about/
├── contact/
├── coworking/
├── ecosystem/
├── home/
└── services/

### Target:

pages/
├── about/
├── contact/
├── coworking/
├── ecosystem/
├── home/
├── programs/
├── facilities/
├── events/
└── gallery/

The existing services concept should become programs.

Preserve useful existing implementation rather than deleting and rebuilding blindly.

## Component Rules

### Global components

components/header/
components/footer/

These remain application-shell components.

### UI primitives

Only create reusable primitives when there is actual reuse:

components/ui/

### Sections

A section should become a reusable component when:

- it is used more than once;
- it contains meaningful logic;
- it represents a stable visual pattern;
- extraction makes maintenance easier.

Do not turn every homepage section into a component automatically.

## Data Rules

Keep content separate from templates:

data/
├── site.data.ts
├── home.data.ts
├── ecosystem.data.ts
├── programs.data.ts
├── facilities.data.ts
├── events.data.ts
└── gallery.data.ts

This makes future CMS/API integration possible without redesigning the UI.

Major claims should have one authoritative source.

## Models

Use types/models only where they provide consistency.

### Potential:

- Event
- Facility
- GalleryItem
- Program

Do not create interfaces for trivial one-off objects.

## Services

Do not create services for static content.

Services are appropriate later for:

- API calls
- event retrieval
- contact submission
- analytics abstractions
- remote media/content

Do not introduce global state management.

## State

Use Angular Signals for local UI state:

- mobile navigation
- selected gallery category
- selected ecosystem item
- local toggles

Do not introduce RxJS or a state library unless a real requirement appears.

## SSR Rules

All important public content must render on the server.

Avoid unguarded:

- window
- document
- browser-only APIs

Important SEO content must not depend on client-only initialization.

## Animation Rules

No animation library is required.

Prefer:

- CSS transitions
- CSS animations
- transform
- opacity
- IntersectionObserver where necessary

Avoid:

- particle engines
- continuous requestAnimationFrame loops
- heavy parallax
- unnecessary scroll listeners
- animation libraries without a clear requirement

All animation must support reduced motion.

## Media Rules

Future optimized structure:

public/media/
├── hero/
│   ├── hero-desktop.mp4
│   ├── hero-mobile.mp4
│   └── hero-poster.webp
├── park/
├── events/
└── gallery/

The original drone footage should be optimized before production use.

Do not duplicate large media unnecessarily.

## SEO Rules

Each route should eventually provide:

- title
- description
- semantic headings
- descriptive links
- image alt text
- SSR content

### Later:

- Open Graph
- structured data
- sitemap
- robots

## Accessibility Rules

Every component must support:

- semantic HTML
- keyboard navigation
- visible focus
- accessible names
- correct headings
- sufficient contrast
- reduced motion
- touch-friendly targets

Hover must never be the only way to access essential information.

## Performance Rules

Priority order:

- SSR
- small initial JavaScript
- optimized hero media
- lazy non-critical imagery
- no unnecessary dependencies
- transform/opacity animation
- minimal runtime work
- no layout shifts
- responsive media
- real-device testing

## Future API/CMS Compatibility

### Initial content:

Typed local data

### Future:

API / CMS
    ↓
Service
    ↓
Typed model
    ↓
Existing page/section components

Do not couple components directly to a future backend.

## Git

### Recommended branches:

main
└── develop
    ├── feature/site-architecture
    ├── feature/design-system
    ├── feature/homepage
    ├── feature/about
    ├── feature/ecosystem
    ├── feature/programs
    ├── feature/space
    ├── feature/events
    ├── feature/gallery
    └── feature/contact

Keep commits focused.

Do not mix architecture, visual redesign and unrelated fixes.

## Implementation Order

- Architecture and routes
- Data/content foundation
- Global design system
- Header/footer
- Homepage
- About
- Ecosystem
- Programs
- Coworking + Facilities
- Events
- Gallery
- Contact
- Performance/SEO/accessibility polish

## Architecture Principle

This is a public website, not an enterprise application.

The architecture exists to keep the project:

- understandable
- fast
- reusable
- SSR-friendly
- SEO-friendly
- easy to update
- ready for future API/CMS integration

Do not over-engineer.
