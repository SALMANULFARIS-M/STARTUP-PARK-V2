# Startup Park Website Blueprint

## 1. Purpose

Startup Park is a founder-focused startup ecosystem in Bengaluru. The website must communicate that Startup Park is a real, active place where founders, programs, mentors, investors, industry, technology, community and infrastructure come together.

The website is not a generic corporate, SaaS, incubator or coworking template.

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

Primary:

- Founders
- Aspiring entrepreneurs
- Startups
- Startup teams

Secondary:

- Investors
- Mentors
- Industry partners
- Corporate partners
- Talent
- Event/community participants
- Coworking users

Institutional:

- Government/ecosystem stakeholders
- Universities
- International ecosystem partners
- Media

## 5. Information Architecture

Primary routes:

/
├── /about
├── /ecosystem
├── /programs
├── /coworking
├── /facilities
├── /events
├── /gallery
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

Coworking

Workspaces and working experience

Facilities

Physical facilities and amenities

Events

Events, announcements and latest activity

Gallery

Real visual story

Contact

Founder, investor, partner and general enquiries

Do not create extra pages unless real content requires them.

## 6. Navigation

Keep navigation restrained.

Conceptual desktop navigation:

Startup Park
About
Ecosystem
Programs
Space
Updates
Contact

Space contains:

Coworking

Facilities

Updates contains:

Events

Gallery

Mobile retains the accessible Signal-driven navigation drawer.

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

## 10. Mission

Four mission pillars:

Empower Founders

Provide structured incubation, mentorship and resources to transform raw ideas into scalable ventures.

Drive Job Creation

Support startups that generate employment and uplift communities across Bengaluru and Karnataka.

Attract Investments

Build strong investor networks to channel capital into high-potential startups.

Build Global Connections

Position Karnataka startups on the world stage through international collaboration, events and partnerships.

## 11. Facilities

The brochure identifies 20 facilities:

Startup & Innovation

Incubator

Startup School

Mentors Pool

Investor Studio

Pitch Studio

Work & Collaboration

Co-working Space

Networking Areas

Event Space

Career Café

Global Connect Lounge

Technology

Fab Lab

AI Infrastructure

AR/VR Lab

Green Studios

Community & Lifestyle

Podcast Studio

Flea Market

Coffee Shops

Food Court

Wellness & Meditation Zone

Library & Resource Center

The Facilities page should feel like exploring a real place, not a repetitive 20-card grid.

## 12. About

Recommended structure:

Our Story
Our Vision
Our Mission
Why Startup Park
Founder / Leadership
Karnataka's Future

The brochure identifies Shafi Shoukath as CEO. Use only approved/public information.

## 13. Coworking

Position coworking as part of the ecosystem.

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

## 16. Content Architecture

Separate content from presentation:

src/app/data/
├── site.data.ts
├── home.data.ts
├── ecosystem.data.ts
├── programs.data.ts
├── facilities.data.ts
├── events.data.ts
└── gallery.data.ts

Use typed models only where useful.

Important: current impact and future goals must be separate content concepts.

## 17. Claims Verification

The brochure contains different numerical claims that may represent current impact, future targets, or different dates.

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

Never present a future target as an achieved result.

## 18. Visual Direction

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

## 19. Brand Colors

Primary: #2A8E9E
Light: #E9F3F4
Deep: #180D39
Neutral: #1D1E20
Accent: #78D6E3

The brochure has brighter yellow/coral/pink/green accents. These may inspire small accents but must not turn the website into a multicolor UI.

## 20. Texture

Use subtle:

grain

architectural grids

fine rules

soft lighting

controlled noise

Texture should be quiet and support hierarchy.

## 21. Animation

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

## 22. Mobile

Mobile is a first-class composition.

Stable cinematic hero crop

Readable hero copy

Optimized video/poster

Vertical ecosystem storytelling

Vertical founder journey

Touch-friendly interactions

No hover-dependent meaning

Accessible mobile navigation

## 23. Performance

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

## 24. SEO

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

## 25. Development Phases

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

Coworking and facilities.

Phase 8 — Events

Events, updates, stories.

Phase 9 — Gallery

Media categories and editorial gallery.

Phase 10 — Contact

Enquiry paths and contact form.

Phase 11 — Production Polish

Performance, mobile, SSR, accessibility, SEO, video and image optimization.

## 26. Definition of Success

A new visitor should understand quickly:

What: A founder-focused startup ecosystem.

Where: Bengaluru / Karnataka.

Who: Founders and the wider startup ecosystem.

What happens: Ideas are validated, ventures are built, people connect, programs run and opportunities grow.

What next: Explore, work, attend, partner, connect or visit.

## 27. Final Creative Rule

Do not try to impress users with the number of effects.

Impress through:

clarity + atmosphere + real content + movement + restraint.

The desired memory is:

Startup Park is a place where something is happening.

not:

That was a website with lots of animations.
