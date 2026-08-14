# Startup Park

This repository contains the public website for Startup Park.

## Website Goal

Build a premium, memorable and information-focused website that communicates Startup Park as a living startup ecosystem in Bengaluru.

The website should showcase:

- Startup ecosystem
- Programs and founder support
- Events and latest updates
- Mentors
- Investors and partners
- Success stories
- Innovation
- Coworking and facilities
- Startup Park's vision and impact

The experience should make a visitor understand what Startup Park is quickly, while also giving them a strong visual memory of the brand.

The creative direction is:

A place where something is happening.

The website should feel alive through real content, real photography/video, thoughtful motion and strong storytelling — not through excessive animation.

## Current Stack

- Angular 22.0.6
- Angular SSR 22.0.6
- Standalone Components
- Angular Signals
- Tailwind CSS v4
- Node.js 24.18.0
- npm 11.16.0
- TypeScript 6.0.3

## Architecture Principles

The website is a public marketing/information website, not an enterprise application.

Priorities:

- Performance
- Visual quality
- Accessibility
- SEO
- SSR compatibility
- Maintainability
- Future API/CMS flexibility

Do not over-engineer.

Prefer small, reusable and understandable components.

## Current Folder Structure

src/app/
├── components/
├── pages/
├── shared/
├── app.ts
├── app.html
├── app.css
├── app.config.ts
├── app.config.server.ts
├── app.routes.ts
└── app.routes.server.ts

The existing architecture should be inspected before adding or moving anything.

## Target Website Routes

/
├── /about
├── /ecosystem
├── /programs
├── /coworking
├── /facilities
├── /events
├── /gallery
└── /contact

Potential future detail routes may include:

/events/:slug
/programs/:slug

Do not implement dynamic detail routes until real content requires them.

## Page Responsibilities

### Home

The main brand experience.

Should communicate:

- What Startup Park is
- Where it is
- Who it is for
- What happens here
- Founder journey
- Ecosystem
- Impact
- Latest activity
- Clear paths to explore or connect

### About

- Story
- Vision
- Mission
- Why Startup Park
- Leadership/founder
- Future direction
- Karnataka/Bengaluru positioning

### Ecosystem

Show the relationships between:

- Founders
- Startups
- Investors
- Mentors
- Industry
- Partners
- Community
- Talent
- Technology
- Universities
- Global connections

This should communicate a connected ecosystem rather than a collection of unrelated cards.

### Programs

The founder journey currently identified from the Startup Park brochure:

- Ideation & Validation
- Market Validation
- MVP Launch
- Branding & Storytelling
- Business Model & Monetization
- Go-To-Market & Growth
- Fundraising & Valuation
- Legal, IP & Compliance
- Operational Playbooks
- Network & Exposure

### Coworking

Position coworking as part of the Startup Park ecosystem, not as a generic commercial coworking product.

### Facilities

The brochure identifies:

- Incubator
- Startup School
- Mentors Pool
- Investor Studio
- Pitch Studio
- Co-working Space
- Networking Areas
- Event Space
- Career Café
- Global Connect Lounge
- Fab Lab
- AI Infrastructure
- AR/VR Lab
- Green Studios
- Podcast Studio
- Flea Market
- Coffee Shops
- Food Court
- Wellness & Meditation Zone
- Library & Resource Center

The final page should feel like exploring a real place rather than displaying twenty identical cards.

### Events

Create a living updates layer for:

- Events
- Workshops
- Programs
- Announcements
- Community activity
- Startup stories
- Important updates

Initially, local typed data is acceptable. Keep the presentation ready for future API/CMS integration.

### Gallery

Suggested categories:

- The Park
- Events
- Founders
- Community
- Programs
- Workspaces
- Moments

### Contact

Support clear paths for:

- Founders
- Investors
- Mentors
- Partners
- Coworking enquiries
- Events
- General enquiries

## Current Progress

- [x] Project setup
- [x] Header
- [x] Final design system
- [x] Hero
- [x] Homepage journey
- [x] Impact
- [x] Events
- [x] Footer
- [x] About
- [x] Ecosystem
- [x] Programs
- [x] Coworking
- [x] Facilities
- [x] Gallery
- [x] Contact

The header currently exists and should be preserved unless a deliberate design-system update is approved.

## Content Source

The Startup Park brochure supplied during development is the primary current reference for:

- Vision
- Mission
- Founder positioning
- Facilities
- Founder journey
- Ecosystem messaging
- Future goals
- Impact direction

Important numerical claims must be separated into:

- Current/verified impact
- Future targets/goals

Never present a future goal as an achieved result.

Claims should be verified before final production publication.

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
- Modern
- Visually refined

Prioritize:

- Typography
- Whitespace
- Composition
- Visual hierarchy
- Texture
- Real imagery
- Controlled color
- Strong storytelling
- Subtle depth

Avoid:

- Generic corporate templates
- Generic SaaS layouts
- Excessive cards
- Excessive gradients
- Excessive glassmorphism
- Rainbow UI
- Excessive rounded containers
- Decorative clutter
- Huge text blocks
- Unnecessary effects

## Brand Colors

Primary: #2A8E9E

Light: #E9F3F4

Deep: #180D39

Neutral: #1D1E20

Accent: #78D6E3

Use these as the primary website palette.

Additional brochure colors may appear only as controlled accents where they improve storytelling. Do not turn the UI into a multicolor interface.

## Motion Direction

The website should feel alive, but motion must remain restrained.

Preferred:

- CSS opacity transitions
- transform
- subtle scale
- hover/focus movement
- lightweight section reveals
- controlled video treatment
- restrained scroll interactions

Avoid:

- Heavy particle systems
- Continuous decorative motion
- Excessive parallax
- Animation on every element
- Layout-shifting animation
- Heavy animation libraries unless there is a strong reason

Always support prefers-reduced-motion.

Animations must be SSR-safe and smooth on mid-range devices.

## Hero Media

Startup Park has real drone footage of the building.

The video can be a major part of the hero experience, but it must not become a performance problem.

Requirements:

- muted
- autoplay where allowed
- playsinline
- looping
- responsive
- non-blocking
- poster fallback
- optimized delivery
- mobile-friendly treatment

The goal is cinematic atmosphere, not simply placing a video behind text.

## Performance

Performance is a first-class requirement.

- Preserve SSR
- Avoid unnecessary JavaScript
- Avoid unnecessary dependencies
- Optimize images and video
- Lazy-load non-critical images
- Avoid layout shifts
- Prefer transform/opacity animations
- Keep initial bundle reasonable
- Test mobile performance
- Do not sacrifice performance for decorative effects

## Accessibility

- Semantic HTML
- Correct heading hierarchy
- Keyboard navigation
- Visible focus states
- Accessible names
- Sufficient contrast
- Touch-friendly controls
- Reduced motion
- Descriptive image alt text

## SEO

All public pages should eventually have:

- descriptive title
- meta description
- semantic headings
- meaningful links
- meaningful image alt text
- SSR-rendered content

Future production work may add:

- Open Graph
- structured data
- sitemap
- robots.txt

## Development Workflow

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
11. Do not modify unrelated files or expand the approved scope without explicit approval, including:
    - Header
    - Footer
    - Other pages
    - Routing
    - Global styles

## Implementation Phases

### Phase 1 — Foundation

- Architecture
- Routes
- Data/content foundation
- Page skeletons

### Phase 2 — Design System

- Typography
- Colors
- Spacing
- Buttons
- Surfaces
- Header
- Footer
- Motion baseline

### Phase 3 — Homepage

- Cinematic hero
- What is Startup Park
- Ecosystem
- Founder journey
- Park/facilities preview
- Latest updates
- Impact
- Final CTA

### Phase 4 — Core Pages

- About
- Ecosystem
- Programs

### Phase 5 — Space

- Coworking
- Facilities

### Phase 6 — Living Content

- Events
- Gallery

### Phase 7 — Contact

### Phase 8 — Production Polish

- Performance
- Mobile
- Accessibility
- SEO
- Media optimization
- SSR validation

## Definition of Success

A new visitor should understand:

What: Startup Park is a founder-focused startup ecosystem.

Where: Bengaluru / Karnataka.

Who: Founders and the wider startup ecosystem.

What happens: Ideas are validated, ventures are built, people connect, programs run and opportunities grow.

What next: Explore, work, attend, partner, connect or visit.

The website should leave the visitor thinking:

Startup Park is a place where something is happening.

not:

This is just another corporate website.
