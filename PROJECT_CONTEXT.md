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
- Space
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
├── /space
├── /events
├── /gallery
├── /partner
└── /contact

`/partner` serves the business/ecosystem-expansion audience (property owners, business centre/mall/commercial complex owners, governments and public agencies, landowners, regional operators, business groups, entrepreneurs interested in expansion, strategic partners) — distinct from the founder-facing ecosystem audience served by the rest of the site. It is a single top-level page; the six expansion models are sections within it, not separate routes.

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

### Space

Position Space as part of the Startup Park ecosystem, not as a generic commercial Space product.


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

### Partner

Serves the business/ecosystem-expansion audience — property owners, business centre/mall/commercial complex owners, governments and public agencies, landowners, regional operators, business groups, entrepreneurs interested in expansion, and strategic partners. This is a separate audience from the founder-facing ecosystem pages.

Scope:

- Partnership opportunity framing — why build/expand with Startup Park (brief, partner-specific; not a restatement of the full vision/mission)
- The six expansion models, in the official terminology: Partnership, Master Lease, Public-Private Partnership, Joint Venture, Franchise, Space Revival — who each is for, how it works, term
- Minimum requirement (1,00,000 sq ft built-up space or equivalent developable land)
- Selective trust/social proof — a credibility-oriented subset of the shared testimonial pool (see Testimonials Architecture below), not the full testimonial list
- Partnership enquiry CTA

Do not duplicate on this page:

- Full vision/mission/purpose statements (belongs on About/Home)
- Full leadership messages (belongs on About)
- Full facilities list (belongs on Space)
- General ecosystem/founder-facing content

Do not create separate routes per expansion model. Do not invent additional expansion models beyond the six defined in the source PDF.

### Contact

Support clear paths for:

- Founders
- Investors
- Mentors
- Partners
- Space enquiries
- Events
- General enquiries

## Current Progress

Reflects the actual state of `src/app/pages/` in the repo — verify before trusting this list; it previously drifted from reality.

- [x] Project setup
- [x] Header (final IA: Home · About · Ecosystem · Programs · Space · Updates · Contact, with Partner With Us as the separate right-hand CTA)
- [x] Design system — typography (Instrument Sans headings / Manrope body-UI / Instrument Serif rare accent)
- [x] Design system — colour (black + white + Startup Park blue — see §Design System — Colour)
- [x] Hero (full-bleed cinematic drone video)
- [x] Homepage journey
- [x] Impact (figures still PENDING VERIFICATION — not sourced from the official PDF)
- [x] Events (sample placeholder listings only — no real events confirmed)
- [x] Footer (dark)
- [x] About
- [x] Ecosystem
- [x] Programs
- [x] Space
- [x] Gallery (category structure only — real media pending)
- [x] Contact
- [x] Partner
- [x] Founder Card (`/founder-card` + `/founder-card/checkout`) — migrated from the previous Startup Park build; content is the management-approved proposal data. **No backend, no CRM and no payment gateway are connected**; the checkout ends on an honest "not submitted / no payment taken" state with an e-mail fallback.

Known follow-ups:

- Footer still reads "© 2026 Startup Hub" — should be Startup Park (brand copy, left unchanged pending approval).
- `FOUNDER_CARD_IMAGES` are Unsplash placeholders; drop final assets into `/public` and update that map.
- Gallery is reachable by route but is no longer in the primary navigation.

## Content Source

The most recently supplied Startup Park content PDF is the current authoritative source. It supersedes older brochure content wherever the two conflict — do not silently prefer older documentation over it. It is the primary reference for:

- Positioning (vision, mission, purpose)
- Leadership (Chairman WOI, CEO WOI India, CEO Startup Park)
- Facilities
- Testimonials
- Founder positioning / ecosystem messaging
- The business/ecosystem expansion model (six models — new; no older equivalent to reconcile)

Older brochure content (founder journey steps, the 20-item facility list, the four mission pillars) remains usable only where the new PDF does not contradict it. Where it conflicts — e.g. the facility list, or the "Shafi Shoukath as CEO" note below — the new PDF wins and the older item is marked legacy/needs-verification rather than deleted outright.

Important numerical claims must be separated into:

- Current/verified impact
- Future targets/goals

Never present a future goal as an achieved result.

Claims should be verified before final production publication.

### Leadership (source: new PDF — verify before production)

- **Shafi Shoukath** — Chairman, World of IQ (WOI). Note: older documentation referred to him as "CEO" — this is incorrect per the new PDF and should not be used.
- **Amar Dixit** — CEO, WOI India.
- **Startup Park CEO** — the new PDF uses two different spellings for the same person: "**ArunDas Janardhanan**" (title/byline usage) and "**Arundas Janathan**" (sign-off usage). This inconsistency is NOT resolved here — flag it for client confirmation before production publication. Do not silently pick one spelling.

### Testimonials Architecture

The new PDF supplies multiple testimonials. Treat them as a single shared, tagged pool (`testimonials.data.ts`) rather than page-specific content:

- Each testimonial belongs to the pool once, tagged for where it may be selectively reused (e.g. `partner-trust`, `homepage-highlight`, `ecosystem`).
- The homepage gets a small trust section only — not every testimonial.
- The Partner page gets a selective, credibility-oriented subset (e.g. government/public figures) — not the full list.
- Other pages may pull selectively from the same pool later.
- Do not invent testimonials or alter their meaning/wording.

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

## Design System — Colour (FINALIZED)

Direction: PREMIUM + ADVANCED + EDITORIAL + TECHNOLOGY + REAL PLACE +
FOUNDER ECOSYSTEM. Explicitly **not** a blue-themed corporate/SaaS site.

Core visual language: **BLACK + WHITE + STARTUP PARK BLUE.**

**Rule: blue is an accent/brand colour, NOT the dominant background.**

### Tokens

Defined once in `src/styles.css` `@theme`; pages inherit them.

| Token | Value | Role |
|---|---|---|
| `sp-black` | #0B0D0F | Near black — primary dark surface |
| `sp-surface` | #111418 | Dark surface — secondary dark, layering |
| `sp-white` | #FFFFFF | Main reading surface |
| `sp-soft` | #F5F7F8 | Soft white — quiet section breaks |
| `sp-primary` | #2A8E9E | Startup Park Blue |
| `sp-primary-dark` | #1F6B78 | Blue hover/pressed |
| `sp-light` | #E9F3F4 | Light blue tint — sparing |
| `sp-accent` | #78D6E3 | Light blue — small labels on dark only |
| `sp-neutral` | #1D1E20 | Body text |

`sp-deep` is a legacy alias resolving to #0B0D0F. It was #180D39
(purple-navy), used for every hero and the body background — the main source
of the previous blue-dominant feel. Prefer `sp-black` in new markup.

### Where each surface is used

- **Dark** — heroes where appropriate, major editorial statements,
  high-impact statistics, selected ecosystem/technology sections, space and
  visual storytelling, partner CTA, footer. **The footer must stay dark.**
- **White** — main information, about, programs, events, detailed editorial,
  founder/community content.
- **Light blue** — sparingly: supporting sections, ecosystem relationship
  sections, soft transitions.
- **Blue** — CTA buttons, links, small labels, numbers/statistics, lines and
  dividers, active states, small accents.

### Section rhythm

Must **not** be Blue → White → Blue → White. Vary it, chosen from each page's
content. Current implemented rhythm:

| Page | Rhythm |
|---|---|
| Home | Dark(video) → White → LightBlue → White → Dark → White → Dark(stats) → White → Soft → Dark |
| About | Dark → White → LightBlue → White → Soft → White → Dark |
| Partner | Dark → White → LightBlue → White → Dark → Surface |
| Founder Card | Dark → White → Soft → White → Dark → White → LightBlue → White → Dark |
| Ecosystem / Programs / Space / Events | Dark → White → Dark |

### Do not

Rainbow/multicolour UI · additional accent colours · blue gradients · glow
effects · excessive glassmorphism · excessive rounded cards · decorative
gradients for a "futuristic" look · generic SaaS/startup template styling.

The premium feel must come from black/white contrast, restrained brand blue,
typography, whitespace, editorial hierarchy, real Startup Park
photography/video, subtle motion, consistent spacing and composition.

### Gold (#C9A968)

Pre-existing, retained in exactly one place: the mobile index numerals in the
header. It is not a core brand colour and must not spread.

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
- Park preview
- Latest updates
- Impact
- Final CTA

### Phase 4 — Core Pages

- About
- Ecosystem
- Programs

### Phase 5 — Space

- Space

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
