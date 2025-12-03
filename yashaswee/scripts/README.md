# Database Seeding Scripts

This directory contains scripts to seed your Supabase database with data from the TypeScript data files.

## Setup

1. Install dependencies:

```bash
npm install @supabase/supabase-js tsx
```

2. Set environment variables:

```bash
export SUPABASE_URL="your-supabase-url"
export SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
export SUPABASE_ANON_KEY="your-anon-key" # Optional
```

Or create a `.env` file:

```
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_ANON_KEY=your-anon-key
```

## Usage

### Seed All Data (Recommended)

```bash
npx tsx scripts/seed-all.ts
```

### Seed Individual Tables

```bash
# Seed achievements
npx tsx scripts/seed-achievements.ts

# Seed badges
npx tsx scripts/seed-badges.ts

# Seed certifications
npx tsx scripts/seed-certifications.ts

# Seed education
npx tsx scripts/seed-education.ts

# Seed FAQs
npx tsx scripts/seed-faq.ts

# Seed gallery
npx tsx scripts/seed-gallery.ts

# Seed hero items
npx tsx scripts/seed-hero.ts

# Seed highlights
npx tsx scripts/seed-highlights.ts

# Seed logos
npx tsx scripts/seed-logos.ts

# Seed media/press
npx tsx scripts/seed-media-press.ts

# Seed positions of responsibility
npx tsx scripts/seed-positions.ts

# Seed projects
npx tsx scripts/seed-projects.ts

# Seed statistics
npx tsx scripts/seed-statistics.ts

# Seed technologies
npx tsx scripts/seed-technology.ts

# Seed testimonials
npx tsx scripts/seed-testimonial.ts

# Seed timeline
npx tsx scripts/seed-timeline.ts

# Seed constants (person, site config)
npx tsx scripts/seed-constants.ts

# Seed CTA
npx tsx scripts/seed-cta.ts

# Seed footer
npx tsx scripts/seed-footer.ts

# Seed audio config
npx tsx scripts/seed-audio.ts
```

## Scripts Overview

- **seed-all.ts**: Seeds all data in the correct order
- **seed-achievements.ts**: Achievements and awards
- **seed-badges.ts**: Platform badges
- **seed-certifications.ts**: Professional certifications
- **seed-education.ts**: Educational background
- **seed-faq.ts**: Frequently asked questions
- **seed-gallery.ts**: Gallery items
- **seed-hero.ts**: Hero section items
- **seed-highlights.ts**: Featured highlights with related people
- **seed-logos.ts**: Organization logos
- **seed-media-press.ts**: Media coverage and press mentions
- **seed-positions.ts**: Positions of responsibility with metrics
- **seed-projects.ts**: Projects with collaborators, technologies, components, and accordions
- **seed-statistics.ts**: Statistics and metrics
- **seed-technology.ts**: Technology stack
- **seed-testimonial.ts**: Testimonials
- **seed-timeline.ts**: Timeline entries with buttons
- **seed-constants.ts**: Person profile and site configuration
- **seed-cta.ts**: Call-to-action configuration
- **seed-footer.ts**: Footer sections and links
- **seed-audio.ts**: Audio configuration
- **seed-categories.ts**: Extracts and seeds unique categories

## Notes

- All scripts use `upsert` to avoid duplicates (based on `id` or unique constraints)
- Relationships are handled automatically (categories, organizations, etc.)
- Scripts can be run multiple times safely (idempotent)
- Use service role key for full database access
