# Startup Park Website Blueprint

## 1. Purpose

Startup Park is a founder-focused startup ecosystem in Bengaluru. The website must communicate that Startup Park is a real, active place where founders, programs, mentors, investors, industry, technology, community and infrastructure come together.

The website is not a generic corporate, SaaS, incubator or Space template.

Core principle: The website should feel alive, but never busy.

## 2. Core Positioning

Startup Park is a founder-focused startup ecosystem in Bengaluru that helps ideas move from ideation and validation through building, launch, growth, investment and global connection.

The website should answer quickly:

- What is Startup Park?
- Who is it for?
- What happens there?
- How does it help founders?
- What spaces and facilities exist?
- What is happening now?
- What is Startup Park building toward?
- How can I become part of it?

## 3. Brand Narrative

Primary creative idea:

Building the future from Bengaluru.

The experience should follow:

Place → People → Ideas → Support → Growth → Connection → Impact

The visitor should feel that Startup Park is a place where something is happening.

## 4. Audiences

The site serves two related but distinct audiences.

### 4a. Ecosystem audience (all pages except /partner)

- Founders
- Startups
- Mentors
- Investors
- Industry
- Programs participants
- Space users
- Events / community participants
- Innovation-focused talent, universities, corporate and international ecosystem partners, media

### 4b. Business/expansion audience (served by /partner only)

- Property owners
- Business centre / mall / commercial complex owners
- Governments and public agencies (state agencies, industrial development corporations, urban bodies)
- Landowners
- Regional operators
- Business groups
- Entrepreneurs interested in expansion
- Strategic partners

This audience does not need the founder-facing ecosystem/vision/mission/facilities content restated — it needs the partnership opportunity and the six expansion models. See Section 16.

## 5. Information Architecture

Primary routes:

/
├── /about
├── /ecosystem
├── /programs
├── /space
├── /events
├── /gallery
├── /partner
└── /contact

Page purposes:

Page

Purpose

Home

Experience, positioning, ecosystem overview

About

Story, vision, mission, founder, goals

Ecosystem

People, relationships, ecosystem pillars

Programs

Founder journey and support

Space

Workspaces, physical facilities and amenities

Events

Events, announcements and latest activity

Gallery

Real visual story

Partner

Partnership/expansion opportunity for property owners, governments, landowners, regional operators and strategic partners — the six expansion models (see Section 16)

Contact

Founder, investor, partner and general enquiries

Do not create extra pages unless real content requires them. `/partner` is the single top-level page for the business/expansion audience — do not split the six expansion models into separate routes.

## 6. Navigation

Keep navigation restrained. Preserve the existing header's visual design and composition — this section governs nav *data* only (`header.ts` signals), not `header.html`/`header.css`.

Conceptual desktop navigation (pill nav, restrained — 6 items, matches current pattern):

Startup Park (logo/home)
About
Ecosystem
Programs
Space
Updates
Partner With Us

Contact remains the existing separate "Get in touch" CTA button — it is not added to the pill list, so the desktop nav does not get crowded.

Space contains (in-page sections, not routes):

Coworking

Facilities

Updates is a label, not a route — it groups:

Events

Gallery

Recommended default: the desktop "Updates" item links to /events (the primary living-content page); Gallery is reachable from the Events page and footer. No dropdown/submenu is introduced.

Mobile retains the accessible Signal-driven navigation drawer, and — because it has room — exposes every destination individually rather than grouping them:

About · Ecosystem · Programs · Space · Events · Gallery · Partner With Us · Contact

## 7. Homepage Story

01. ARRIVAL
02. WHAT IS STARTUP PARK?
03. THE ECOSYSTEM
04. THE FOUNDER JOURNEY
05. THE PARK / PHYSICAL EXPERIENCE
06. WHAT'S HAPPENING NOW
07. IMPACT & VISION
08. ENTER THE ECOSYSTEM

### Hero

Use the real Startup Park drone/building footage as a cinematic introduction.

It should feel integrated into the composition rather than being a generic full-screen background.

Use:

- controlled crop
- subtle scale
- atmospheric grade
- editorial typography
- restrained overlay
- poster fallback

Video must be:

- muted
- autoplay where allowed
- playsinline
- looping
- non-blocking
- responsive
- SSR-safe

## 8. Ecosystem

Core ecosystem participants:

- Founders
- Investors
- Mentors
- Industry
- Partners
- Community
- Technology
- Talent
- Women entrepreneurs
- Sustainability
- Global connections

The final design should communicate relationships, not a collection of unrelated cards.

## 9. Founder Journey / Programs

The brochure establishes:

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

This should feel like a journey through Startup Park, not a generic services grid.

The page should be called Programs, not Services.

## 10. Mission, Vision & Purpose

Canonical statements (source: new PDF — use as the primary top-line copy):

**Vision:** To build a connected network of world class entrepreneurial ecosystems where ideas find infrastructure, founders find opportunity, and innovation evolves into enterprises that shape the future.

**Mission:** To build the infrastructure and ecosystem that enables entrepreneurs to move from potential to progress, and from ideas to sustainable enterprises.

**Purpose:** To make the journey of building a business more connected, accessible and capable of creating lasting impact.

The four mission pillars below are retained as supporting elaboration under the canonical Mission statement — they are not contradicted by the new PDF, but they are not the top-line statement.

Four mission pillars:

Empower Founders

Provide structured incubation, mentorship and resources to transform raw ideas into scalable ventures.

Drive Job Creation

Support startups that generate employment and uplift communities across Bengaluru and Karnataka.

Attract Investments

Build strong investor networks to channel capital into high-potential startups.

Build Global Connections

Position Karnataka startups on the world stage through international collaboration, events and partnerships.

## 11. Space (Facilities)

Facilities list per the new PDF (current authoritative source — supersedes the older 20-item brochure list below where they conflict):

Work & Meet

Startup Workspace — flexible shared desks, private cabins, high-speed internet, team-friendly zones

Investor Lounge — premium setting for funding conversations, mentor meetings, partnership discussions

Board Rooms — client pitches, investor reviews, strategy meetings, leadership sessions

Learn & Build

Innovation Labs — prototyping, testing, design thinking, product development

Startup School — practical learning ecosystem, strategy to execution

Mentors Pool — experienced mentors, industry expertise, guidance

Pitch Studio — refine story and proposition, practice before investor conversations

Connect & Grow

Networking Areas — purpose-built spaces for founders, professionals, investors, innovators

Investor Studio — brings ambitious startups closer to investors, VCs, angel networks

Event & Training Centre — workshops, bootcamps, pitch days, panel discussions, product launches

Event Space — conferences, workshops, meetups, product showcases

Global Connect Lounge — connects local founders with global entrepreneurs, businesses, investors

Media & Content

Podcast Studio — founder interviews, brand stories, product announcements, social content

Community & Lifestyle

Startup Café — informal energy zone for coffee meetings, casual networking

Coffee Shops — informal meeting spaces for spontaneous connections

Food Court — diverse culinary choices for founders, teams, visitors

Wellness Centre / Wellness & Meditation Zone — yoga, meditation, stress management, recovery

Library & Resource Center — curated knowledge environment for research and decision-making

Technology & Sustainability

AI Infrastructure — next-generation technology and AI-enabled resources

Green Studios — innovation at the intersection of sustainability and responsible growth

The Space page should feel like exploring a real place, not a repetitive card grid.

### Legacy facility names (older brochure — needs verification, not currently in the new PDF)

Incubator, Co-working Space (renamed to Startup Workspace above), Career Café (possibly superseded by Startup Café above), Fab Lab, AR/VR Lab, Flea Market. Do not present these as current until confirmed with the client — they are flagged, not deleted, pending confirmation of whether they are still offered.

## 12. About

Recommended structure:

Our Story
Our Vision
Our Mission
Our Purpose
Why Startup Park
Leadership
Karnataka's Future

Leadership (source: new PDF — supersedes older documentation):

- **Shafi Shoukath** — Chairman, World of IQ. Older documentation incorrectly referred to him as "CEO" — do not use that title; he is Chairman of WOI, the parent organization.
- **Amar Dixit** — CEO, WOI India.
- **Startup Park CEO** — the new PDF is internally inconsistent on this person's name spelling: "ArunDas Janardhanan" (title/byline) vs "Arundas Janathan" (message sign-off). **This is flagged for client verification and must not be silently resolved before production.**

Use only approved/public information, and hold the CEO name pending verification.

## 13. Space

Position Space as part of the ecosystem.

Communicate:

Work environment

Flexible spaces

Startup community

Networking

Meeting spaces

Events

Ecosystem access

Visit/enquiry path

Do not make it look like a generic commercial coworking website.

## 14. Events & Updates

The website must have a living layer.

Potential content:

- Events
- Workshops
- Programs
- Announcements
- Community activity
- Startup stories
- Important updates

The homepage should show a small latest-updates preview.

Start with local typed data. Keep the UI ready for future API/CMS integration.

## 15. Gallery

Suggested categories:

- The Park
- Events
- Founders
- Community
- Programs
- Workspaces
- Moments

Use real photography wherever possible.

## 16. Partner / Business Expansion

`/partner` serves the business/expansion audience (Section 4b) — property owners, business centre/mall/commercial complex owners, governments and public agencies, landowners, regional operators, business groups, entrepreneurs interested in expansion, strategic partners.

Content scope (from the new PDF's expansion-model section only):

- Partnership opportunity framing — why build/expand with Startup Park. Brief and partner-specific; not a restatement of the full Vision/Mission/Purpose from Section 10.
- The six expansion models, in the official terminology — each with **For** (who it's for), **How it works**, and **Term**:
  1. **Partnership** — For: owners of operating business centres, malls and commercial complexes. The owner retains the asset and tenant contracts; Startup Park is appointed manager (branding, tenant curation, ecosystem programming, marketing, community operations), earning a monthly management fee plus a share of revenue above a recorded baseline. Term: management agreement, 3–5 years.
  2. **Master Lease** — For: property owners seeking assured returns without operational involvement. Startup Park leases the entire premises long-term, invests in design/fitout, and operates the facility; the owner receives fixed monthly rent with agreed escalation and no operational responsibility. Startup Park retains all revenue from members, tenants, events and services. Term: 10 years, with a defined rent-free fitout period.
  3. **Public-Private Partnership** — For: state agencies, industrial development corporations and urban bodies. Land is allotted on a long-term concession; Startup Park designs, finances, builds and operates the facility through a dedicated project company against agreed commitments on enterprises created, jobs generated and investment attracted. A defined portion of built-up area is developed as commercial space to sustain the incubation component. Term: long-term concession with performance milestones and periodic reporting.
  4. **Joint Venture** — For: landowners with developable land. The landowner contributes land; Startup Park contributes master planning, development management, capital partners, brand, operations and sales/marketing of the developed inventory. Returns are shared through revenue share, area share, or equity in a project company. Term: project duration, followed by long-term operations.
  5. **Franchise** — For: regional operators, business groups and entrepreneurs in new cities. The franchise partner provides space and capital and operates locally under the Startup Park brand; Startup Park provides brand licence, operating playbook, technology platform, team training and network access. Startup Park earns a one-time franchise fee plus ongoing royalty; territory rights are defined and protected. Term: renewable franchise agreement.
  6. **Space Revival** — For: owners of vacant or underperforming commercial and industrial property. Startup Park takes over the property and converts it into an operating innovation campus through adaptive reuse (design, fitout, repositioning, tenanting). Commercials are graded: nominal rent during revival, moving to revenue share as occupancy stabilises. Term: long-term lease or operating agreement.
- Minimum requirement: all full-format Startup Parks require a minimum of 1,00,000 sq ft of built-up space or equivalent developable land.
- Selective trust/social proof — a credibility-oriented subset of the shared testimonial pool (Section 17), not the full list.
- Partnership enquiry CTA.

Explicitly do not duplicate on this page: full Vision/Mission/Purpose (Section 10), full leadership messages (Section 12), the full facilities list (Section 11), or general ecosystem/founder-facing content.

Do not create a route per expansion model. Do not invent additional models beyond the six above.

## 17. Testimonials Architecture

The new PDF supplies multiple testimonials from founders, public figures and the WOI Chairman/CEO messages. Treat these as a single shared, tagged trust/social-proof pool rather than page-specific copy.

Model: each testimonial is `{ quote, name, role?, tags[] }`, stored once in `testimonials.data.ts` (Section 18), tagged for where it may be selectively reused — e.g. `partner-trust`, `homepage-highlight`, `ecosystem`.

Placement rules:

- Homepage: a small trust section only (a few items) — never the full list.
- Partner page: a selective, credibility-oriented subset (e.g. public figures, government endorsement) that supports the partnership pitch.
- Other pages may pull selectively from the same pool later.
- Do not invent testimonials or alter their wording/meaning. Quote them verbatim from the source PDF.

## 18. Content Architecture

Separate content from presentation:

src/app/data/
├── site.data.ts
├── home.data.ts
├── ecosystem.data.ts
├── programs.data.ts
├── space.data.ts
├── events.data.ts
├── gallery.data.ts
├── partner.data.ts        (six expansion models + minimum requirement)
├── testimonials.data.ts   (shared, tagged testimonial pool — Section 17)
├── leadership.data.ts     (Chairman WOI / CEO WOI India / CEO Startup Park, with a `verified` flag)
└── impact.data.ts         (current/verified impact vs 2030 goals)

Use typed models only where useful.

Important: current impact and future goals must be separate content concepts.

## 19. Claims Verification

The brochure and the new PDF contain numerical claims and leadership/facility details that may represent current fact, future targets, or unresolved inconsistencies.

Do not publish major figures until verified.

Separate:

Current Impact

from:

2030 Goals

Verify:

startups

jobs

funding

other impact figures

Also verify before production:

- Startup Park CEO name spelling ("ArunDas Janardhanan" vs "Arundas Janathan" — see Section 12)
- Facility list reconciliation between the old brochure and the new PDF (see Section 11's Legacy facility names)

Never present a future target as an achieved result.

## 20. Visual Direction

The website should feel:

- Premium
- Minimal
- Spacious
- Editorial
- Confident
- Technology-focused
- Human
- Architectural
- Refined

Avoid:

generic corporate layouts

generic SaaS templates

excessive cards

excessive gradients

excessive glassmorphism

rainbow palettes

excessive rounded containers

decorative clutter

huge text walls

## 21. Brand Colors

Core visual language: BLACK + WHITE + STARTUP PARK BLUE.

Blue is an accent/brand colour, NOT the dominant background.

Near Black: #0B0D0F      (`sp-black`   — primary dark surface)
Dark Surface: #111418    (`sp-surface` — secondary dark, layering)
White: #FFFFFF           (`sp-white`   — main reading surface)
Soft White: #F5F7F8      (`sp-soft`    — quiet section breaks)
Startup Park Blue: #2A8E9E (`sp-primary` — CTAs, links, labels, stats, dividers)
Light Blue Tint: #E9F3F4 (`sp-light`   — sparing, supporting sections)
Light Blue: #78D6E3      (`sp-accent`  — small labels on dark only)
Neutral: #1D1E20         (`sp-neutral` — body text)

`sp-deep` is a legacy alias resolving to #0B0D0F. It was #180D39, a
purple-navy used for every hero and the body background — the main source of
the previous blue-dominant feel.

Dark carries heroes, editorial statements, high-impact statistics, visual
storytelling, the partner CTA and the footer. White carries the main
information and editorial content. Light blue is used sparingly for
supporting and ecosystem-relationship sections.

Section rhythm must not be Blue → White → Blue → White — vary it per page.
See PROJECT_CONTEXT.md §Design System — Colour for the implemented rhythm.

The brochure has brighter yellow/coral/pink/green accents. These must not
enter the UI — no additional accent colours, no blue gradients, no glow
effects, no decorative gradients.

## 22. Texture

Use subtle:

grain

architectural grids

fine rules

soft lighting

controlled noise

Texture should be quiet and support hierarchy.

## 23. Animation

Animation communicates hierarchy and interaction.

Prefer:

- opacity
- transform
- subtle scale
- hover/focus movement
- lightweight reveals
- restrained cinematic transitions

Avoid:

particle systems

continuous decorative animation

excessive parallax

animation on every element

layout-shifting animation

heavy animation libraries

Respect prefers-reduced-motion.

## 24. Mobile

Mobile is a first-class composition.

Stable cinematic hero crop

Readable hero copy

Optimized video/poster

Vertical ecosystem storytelling

Vertical founder journey

Touch-friendly interactions

No hover-dependent meaning

Accessible mobile navigation

## 25. Performance

Priorities:

- SSR meaningful content
- Optimized hero media
- Modern image formats
- Lazy non-critical images
- No unnecessary JavaScript
- No unnecessary dependencies
- Transform/opacity animation
- Avoid layout shifts
- Responsive media
- Test on mid-range mobile devices

## 26. SEO

Every public page should have:

descriptive title

meta description

semantic heading hierarchy

descriptive links

meaningful alt text

SSR-rendered content

Future:

Open Graph

structured data

sitemap

robots.txt

## 27. Development Phases

Phase 1 — Architecture

Routes, folders, data foundation, rename Services → Programs, page foundations.

Phase 2 — Design System

Colors, typography, spacing, buttons, surfaces, header, footer, motion baseline.

Phase 3 — Homepage

Hero, video, ecosystem, founder journey, park, updates, impact, CTA.

Phase 4 — About

Story, vision, mission, founder, goals.

Phase 5 — Ecosystem

Stakeholders, relationships, ecosystem pillars.

Phase 6 — Programs

Founder journey and support.

Phase 7 — Space

Space

Phase 8 — Events

Events, updates, stories.

Phase 9 — Gallery

Media categories and editorial gallery.

Phase 10 — Contact

Enquiry paths and contact form.

Phase 11 — Partner

Expansion-model content, partnership CTA, selective trust section.

Phase 12 — Production Polish

Performance, mobile, SSR, accessibility, SEO, video and image optimization.

## 28. Definition of Success

A new visitor should understand quickly:

What: A founder-focused startup ecosystem.

Where: Bengaluru / Karnataka.

Who: Founders and the wider startup ecosystem.

What happens: Ideas are validated, ventures are built, people connect, programs run and opportunities grow.

What next: Explore, work, attend, partner, connect or visit.

## 29. Final Creative Rule

Do not try to impress users with the number of effects.

Impress through:

clarity + atmosphere + real content + movement + restraint.

The desired memory is:

Startup Park is a place where something is happening.

not:

That was a website with lots of animations.
