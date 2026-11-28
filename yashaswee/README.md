# Software Engineer Portfolio

A modern, high-performance portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases professional achievements, projects, and skills with a focus on performance, SEO, and user experience.

## Table of Contents

- [About](#about)
- [Recent Updates](#recent-updates)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Performance](#performance)
- [SEO Features](#seo-features)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## About

This portfolio website represents the professional journey of Yashaswee Kesharwani, a software engineer, entrepreneur, and innovator. The site demonstrates modern web development practices with a focus on performance, accessibility, and user experience.

The portfolio includes comprehensive sections covering:

- Professional background and achievements
- Featured projects and technical work with technology showcases
- Educational journey and certifications
- Skills and technology expertise
- Client testimonials with rating system
- Interactive features including confetti animations
- Contact information and social links

## Recent Updates

The portfolio has been continuously updated with new features and improvements:

- **Confetti Animations**: Added canvas-based confetti effects for celebrations
- **Testimonials System**: Implemented client testimonials with rating bars
- **GitHub Contributions**: Dynamic GitHub contribution charts in hero section
- **Scroll Enhancements**: Improved scroll-to-top functionality and smooth scrolling
- **Technology Showcase**: Enhanced project sections with technology displays
- **Accessibility Improvements**: Better keyboard navigation and screen reader support
- **Performance Optimizations**: Enhanced image optimization and bundle size reduction
- **Sentry Integration**: Comprehensive error tracking and performance monitoring

## Features

### Core Functionality

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Dark/Light Theme**: System preference detection with manual override and keyboard shortcut (Cmd+K / Ctrl+K)
- **Interactive Components**: Smooth animations and micro-interactions powered by Framer Motion
- **Performance Optimized**: Fast loading times with Turbopack and optimized smooth scrolling
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Smooth Scrolling**: Advanced Lenis-based smooth scrolling with momentum and touch support
- **Smooth Cursor**: Custom animated cursor with spring physics and hover effects
- **Command Palette**: Keyboard-driven navigation (Cmd+K / Ctrl+K) with search functionality
- **Scroll Progress**: Visual scroll progress indicator
- **Sticky Banner**: Dynamic banner system for announcements

### Audio System

- **Audio Manager**: Comprehensive audio system with sound effects
- **Button Click Sounds**: Interactive audio feedback for user actions
- **Scroll Audio**: Audio triggers based on scroll position and visibility
- **Audio Provider**: Context-based audio management throughout the application
- **Customizable Audio**: Configurable sound effects and volume controls

### Interactive Features

- **Confetti Effects**: Canvas-based confetti animations for celebrations
- **Testimonials**: Client and colleague recommendations with rating system
- **Scroll to Top**: Smooth scroll-to-top functionality
- **GitHub Contributions**: Dynamic GitHub contribution charts
- **Video Dialogs**: Interactive video components with fullscreen support

### Content Management

- **Dynamic Content**: Type-safe data structures with TypeScript
- **Image Optimization**: Cloudinary integration with multiple formats (WebP, AVIF)
- **SEO Ready**: Comprehensive meta tags and structured data
- **Social Sharing**: Open Graph and Twitter Card support
- **RSS Feed**: Automatic content syndication
- **Sitemap Generation**: Dynamic XML sitemap for search engines
- **Robots.txt**: Search engine directives

### Portfolio Sections

- **Hero Section**: Carousel-based hero with dynamic content and GitHub contributions
- **About**: Personal information and background
- **Statistics**: Key metrics and achievements overview
- **Timeline**: Career timeline and milestones
- **Featured Projects**: Highlighted projects with detailed descriptions and technologies
- **All Projects**: Complete project portfolio with filtering and technology showcase
- **Featured Achievements**: Key accomplishments and awards
- **Highlights**: Career highlights and notable moments
- **Technology Stack**: Skills and technologies showcase
- **Position of Responsibilities**: Leadership and management roles
- **Badges**: Professional certifications and recognitions
- **Media & Press**: Press coverage and media mentions
- **Gallery**: Visual portfolio and project showcases
- **Education**: Academic background and qualifications
- **Certifications**: Professional certifications and courses
- **Testimonials**: Client and colleague recommendations with rating system
- **FAQ**: Frequently asked questions
- **Community**: Social links and community engagement
- **Contact**: Disabled contact form retained for future Mailchimp integration, plus an embedded Cal.com booking calendar

### Developer Experience

- **TypeScript**: Full type safety throughout the application
- **ESLint & Prettier**: Consistent code formatting and linting
- **Component Library**: Reusable UI components with Radix UI and shadcn/ui
- **Configuration System**: Centralized settings and environment management
- **Error Boundaries**: Comprehensive error handling and recovery
- **Loading States**: Optimized loading indicators and suspense boundaries

## Tech Stack

### Frontend

- **Next.js 15.5.0**: React framework with App Router
- **React 19.1.1**: UI library with latest features
- **TypeScript 5**: Type-safe development
- **Tailwind CSS 4.1.12**: Utility-first CSS framework
- **Framer Motion 12.23.12**: Animation library
- **Motion 12.23.12**: Additional animation utilities

### UI Components & Design Systems

- **Radix UI**: Accessible component primitives
  - Accordion, Avatar, Context Menu, Dialog, Dropdown Menu
  - Hover Card, Icons, Label, Navigation Menu, Scroll Area
  - Separator, Slot, Tooltip
- **shadcn/ui**: Modern component library with New York style
- **Aceternity UI**: Premium UI components and effects
- **Magic UI**: Advanced UI components and animations
- **Lucide React 0.541.0**: Icon library
- **React Icons 5.5.0**: Additional icon sets
- **Devicon 2.17.0**: Technology and programming icons
- **Class Variance Authority 0.7.1**: Component variant management

### Animation & Interactions

- **Lenis 1.3.11**: Smooth scrolling library
- **Framer Motion 12.23.12**: Animation and gesture library
- **Embla Carousel 8.6.0**: Carousel and slider components
- **React Three Fiber 9.0.0**: 3D graphics and animations
- **Three.js 0.180.0**: 3D graphics library

### Audio System

- **Custom Audio Manager**: Context-based audio management
- **Audio Hooks**: useAudio, useButtonClickSound, useScrollAudio
- **Sound Effects**: Interactive audio feedback system

### Development Tools

- **ESLint 9**: Code linting with multiple plugins
  - TypeScript ESLint, React Hooks, Import, Promise, Unicorn
- **Prettier 3.6.2**: Code formatting
- **PostCSS 8.5.6**: CSS processing
- **Turbopack**: Fast bundling (development)
- **Critters 0.0.23**: CSS inlining for performance

### Performance & SEO

- **Next.js Image Optimization**: Automatic image optimization
- **Next Cloudinary 6.16.0**: Cloud-based image management
- **Dynamic OG Images**: Server-side generated social media images
- **RSS Feed**: Automatic content syndication
- **Sitemap Generation**: Search engine optimization
- **Robots.txt**: Search engine directives

### Utilities & Libraries

- **clsx 2.1.1**: Conditional className utility
- **tailwind-merge 3.3.1**: Tailwind class merging
- **cmdk 1.1.1**: Command palette functionality
- **qss 3.0.0**: Query string serialization
- **sonner 2.0.7**: Toast notifications
- **react-use-measure 2.1.7**: Element measurement hooks
- **ts-key-enum 3.0.13**: TypeScript key enumeration
- **canvas-confetti 1.9.3**: Confetti animation effects
- **github-contributions-canvas 0.8.0**: GitHub contribution charts
- **cheerio 1.1.2**: Server-side HTML parsing
- **lodash 4.17.21**: Utility functions

### Monitoring & Analytics

- **Sentry 10.10.0**: Error tracking and performance monitoring with automatic instrumentation
- **Google Analytics**: Web analytics (configurable)
- **Google Tag Manager**: Tag management (configurable)
- **Vercel Web Analytics**: Visitor and page analytics
- **Vercel Speed Insights**: Real-user performance monitoring
- **Vercel Cron Monitors**: Automatic monitoring integration

### Styling & Typography

- **Tailwind CSS Typography 0.5.16**: Typography plugin
- **tw-animate-css 1.3.7**: Animation utilities
- **Custom CSS Variables**: Design system tokens

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yashaswee-com/yashaswee.com.git
cd yashaswee.com/yashaswee
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:

```env
NEXT_PUBLIC_BASE_URL=https://yashaswee.com
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=your-numeric-meta-pixel-id
NEXT_PUBLIC_CALCOM_URL=https://cal.com/yashaswee

# Mailchimp Configuration (for contact form)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
MAILCHIMP_DC=your_data_center_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here

# Password Protection (for protected routes)
PAGE_ACCESS_PASSWORD=your_password_here

# Sentry Configuration (optional)
SENTRY_DSN=your_sentry_dsn_here
SENTRY_ORG=your_sentry_org_here
SENTRY_PROJECT=your_sentry_project_here
SENTRY_AUTH_TOKEN=your_sentry_auth_token_here
```

5. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
yashaswee/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── authenticate/         # Authentication endpoint
│   │   ├── check-auth/           # Auth verification
│   │   ├── contact/              # Contact form handler
│   │   ├── og/                   # Open Graph image generation
│   │   ├── rss/                  # RSS feed endpoint
│   │   └── sentry-example-api/   # Sentry testing endpoint
│   ├── globals.css               # Global styles with Lenis integration
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Home page with all sections
│   ├── not-found.tsx             # 404 page
│   ├── global-error.tsx          # Global error boundary
│   ├── robots.ts                 # Robots.txt generation
│   └── sitemap.ts                # Sitemap generation
├── components/                    # React components
│   ├── folio/                    # Portfolio-specific components
│   │   ├── about.tsx             # About section
│   │   ├── achievements.tsx      # Achievements display
│   │   ├── arc-timeline.tsx      # ARC timeline component
│   │   ├── badges.tsx            # Badges and certifications
│   │   ├── banner.tsx            # Banner components
│   │   ├── banner-2.tsx          # Sticky banner
│   │   ├── carousel-hero.tsx     # Hero carousel
│   │   ├── certifications.tsx   # Certifications section
│   │   ├── community.tsx         # Community links
│   │   ├── contact.tsx           # Contact form
│   │   ├── cta.tsx               # Call-to-action
│   │   ├── education.tsx         # Education section
│   │   ├── faq.tsx               # FAQ section
│   │   ├── featured-achievements.tsx # Featured achievements
│   │   ├── featured-highlight.tsx    # Featured highlights
│   │   ├── featured-patents.tsx      # Featured patents
│   │   ├── featured-projects.tsx     # Featured projects
│   │   ├── footer.tsx            # Footer component
│   │   ├── footer-text.tsx       # Footer text animation
│   │   ├── gallery.tsx           # Gallery component
│   │   ├── hero.tsx              # Hero section
│   │   ├── highlights.tsx        # Highlights section
│   │   ├── logos.tsx             # Company logos
│   │   ├── media-press.tsx       # Media and press
│   │   ├── navbar.tsx            # Navigation bar
│   │   ├── patents.tsx           # Patents section
│   │   ├── position-of-responsibilities.tsx # Leadership roles
│   │   ├── projects.tsx          # Projects section
│   │   ├── statistics.tsx        # Statistics display
│   │   ├── technology.tsx        # Technology stack
│   │   ├── testimonial.tsx       # Testimonials
│   │   └── timeline.tsx          # Timeline component
│   ├── ui/                       # Reusable UI components (shadcn/ui)
│   │   ├── button.tsx            # Button component
│   │   ├── card.tsx              # Card component
│   │   ├── dialog.tsx            # Dialog component
│   │   ├── input.tsx             # Input component
│   │   ├── loading.tsx           # Loading component
│   │   ├── smooth-cursor.tsx     # Smooth cursor
│   │   ├── confetti.tsx          # Confetti animation component
│   │   ├── rating-bar.tsx        # Rating bar component
│   │   ├── scroll-to-top.tsx     # Scroll to top component
│   │   └── ...                   # Other UI components
│   ├── aceternity/               # Aceternity UI components
│   │   ├── background-beams.tsx  # Background effects
│   │   ├── direction-aware-hover.tsx # Hover effects
│   │   ├── link-preview.tsx      # Link previews
│   │   └── text-hover-effect.tsx # Text hover effects
│   ├── magicui/                  # Magic UI components
│   │   ├── scroll-progress.tsx   # Scroll progress indicator
│   │   └── ...                   # Other Magic UI components
│   ├── audio/                    # Audio system components
│   ├── examples/                 # Component examples
│   │   ├── fullscreen-video-test.tsx
│   │   └── video-dialog-examples.tsx
│   ├── seo.tsx                   # SEO component
│   ├── error-boundary.tsx        # Error boundary
│   ├── command-palette.tsx       # Command palette
│   ├── smooth-scroll-provider.tsx # Smooth scroll provider
│   ├── theme-provider.tsx        # Theme provider
│   └── theme-keyboard-shortcut-handler.tsx # Theme shortcuts
├── data/                         # Content and configuration
│   ├── achievements.ts           # Achievement data
│   ├── audio.ts                  # Audio configuration
│   ├── badges.ts                 # Badges data
│   ├── certifications.ts         # Certification data
│   ├── constants.tsx             # Site constants
│   ├── cta.tsx                   # CTA content
│   ├── education.ts              # Education data
│   ├── faq.ts                    # FAQ data
│   ├── footer.tsx                # Footer content
│   ├── gallery.ts                # Gallery data
│   ├── hero.ts                   # Hero content
│   ├── highlights.ts             # Highlights data
│   ├── logos.ts                  # Company logos
│   ├── media-press.ts            # Media and press data
│   ├── position-of-responsibility.ts # Leadership roles
│   ├── project.ts                # Project data
│   ├── statistics.ts             # Statistics data
│   ├── technology.ts             # Technology stack data
│   ├── testimonial.ts            # Testimonials data
│   └── timeline.ts               # Timeline data
├── hooks/                        # Custom React hooks
│   ├── use-audio.ts              # Audio management hooks
│   ├── use-button-click-sound.ts # Button sound hooks
│   ├── use-smooth-scroll.ts      # Smooth scroll hooks
│   └── use-theme-keyboard-shortcut.ts # Theme shortcut hooks
├── lib/                          # Utility functions
│   ├── config.ts                 # Configuration management
│   ├── utils.ts                  # Utility functions
│   ├── cloudinary.ts             # Cloudinary integration
│   ├── cloudinary-data.ts        # Cloudinary data helpers
│   └── filtering.ts              # Data filtering utilities
├── types/                        # TypeScript type definitions
│   ├── config.types.ts           # Configuration types
│   ├── content.types.ts          # Content types
│   └── index.ts                  # Type exports
├── public/                       # Static assets
│   ├── fonts/                    # Custom fonts
│   ├── Yashaswee_Kesharwani_CV.pdf # Resume
│   └── ...                       # Other static files
├── templates/                    # Documentation templates
│   ├── build.md                  # Build instructions
│   ├── fix-error.md              # Error fixing guide
│   └── lint.md                   # Linting guide
├── docs/                         # Documentation
│   ├── audio-system.md           # Audio system documentation
│   └── password-protection.md    # Password protection guide
├── instrumentation.ts            # Sentry instrumentation
├── instrumentation-client.ts     # Client-side instrumentation
├── sentry.edge.config.ts         # Sentry edge config
├── sentry.server.config.ts       # Sentry server config
├── components.json               # shadcn/ui configuration
├── eslint.config.mjs             # ESLint configuration
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

## Configuration

The application uses a centralized configuration system in `lib/config.ts`:

### Portfolio content modes

Both `NEXT_PUBLIC_STATIC_CONTENT` and `NEXT_PUBLIC_SUPABASE_ENABLED` are
required and must be set explicitly to `true` or `false`.

To load Vercel Analytics and Speed Insights, enable Web Analytics in the
Vercel project first and set `NEXT_PUBLIC_VERCEL_ANALYTICS_ENABLED=true`.
Leaving it disabled avoids loading the analytics script on deployments where
Web Analytics has not been configured.

| Static content | Supabase | Result                                                                                       |
| -------------- | -------- | -------------------------------------------------------------------------------------------- |
| `true`         | `false`  | Build static pages from checked-in `features/*/data` files.                                  |
| `true`         | `true`   | Fetch and validate all portfolio data during build, then publish it statically.              |
| `false`        | `false`  | Deploy without Supabase and use checked-in data in the browser.                              |
| `false`        | `true`   | Fetch portfolio data from Supabase in the browser, while keeping the existing fallback data. |

Static builds fail when required hardcoded collections are empty, Supabase is
enabled without valid public configuration, or an enabled static Supabase
build cannot retrieve every required portfolio collection.

The production service worker caches public pages and successfully visited
assets for offline reloads. API routes, admin pages, and monitoring traffic are
always network-only and are never served from the offline cache.

### Base Configuration

```typescript
export const config = {
  baseURL: "https://yashaswee.com",
  routes: { "/": true, "/about": true, "/contact": true, "/admin": true },
  protectedRoutes: { "/admin": true },
  display: {
    location: true,
    time: true,
    themeSwitcher: true,
    scrollProgress: true,
    smoothCursor: true,
  },
  theme: {
    defaultTheme: "system",
    enableSystem: true,
    disableTransitionOnChange: true,
  },
  performance: {
    enableTurbopack: true,
    imageOptimization: {
      qualities: [25, 50, 75, 85, 90, 95, 100],
      formats: ["image/webp", "image/avif"],
    },
  },
  seo: {
    defaultTitle: "Yashaswee Kesharwani - Portfolio",
    defaultDescription:
      "Yashaswee Kesharwani's Portfolio - Software Engineer, Entrepreneur, and Innovator",
    keywords: [
      "Yashaswee Kesharwani",
      "Software Engineer",
      "Portfolio",
      "Computer Science",
      "LPU",
      "Data First Marketing",
      "AI",
      "Machine Learning",
      "Web Development",
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Yashaswee Kesharwani Portfolio",
    },
    twitter: { card: "summary_large_image", creator: "@yashaswee" },
  },
  socialSharing: {
    display: true,
    platforms: {
      linkedin: true,
      twitter: true,
      facebook: false,
      whatsapp: true,
      email: true,
      copyLink: true,
    },
  },
  analytics: {
    googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  content: {
    enableRSS: true,
    enableSitemap: true,
    enableRobots: true,
    enableOGImages: true,
  },
  textLengths: {
    short: 50,
    medium: 150,
    long: 300,
    extraLong: 500,
    cardDescription: 120,
    testimonial: 500,
    projectDescription: 200,
    achievementDescription: 180,
    faqAnswer: 500,
    timelineContent: 100,
    accordionContent: 400,
  },
};
```

### Environment Variables

```env
NEXT_PUBLIC_BASE_URL=https://yashaswee.com
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=your-numeric-meta-pixel-id
NEXT_PUBLIC_CALCOM_URL=https://cal.com/yashaswee

# Mailchimp Configuration (for contact form)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
MAILCHIMP_DC=your_data_center_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here

# Password Protection (for protected routes)
PAGE_ACCESS_PASSWORD=your_password_here
```

### Customization

1. Update `lib/config.ts` for global settings
2. Modify `data/constants.tsx` for content
3. Customize components in `components/`
4. Add new pages in `app/`
5. Configure audio settings in `data/audio.ts`
6. Update theme settings in `lib/config.ts`

## Performance

### Optimizations

- **Turbopack**: Fast bundling for development and production
- **Image Optimization**: Multiple formats (WebP, AVIF) with responsive sizing via Cloudinary
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Analysis**: Optimized package imports and tree shaking
- **Caching**: Strategic caching for static assets and API responses
- **Smooth Scrolling**: Hardware-accelerated Lenis smooth scrolling
- **CSS Optimization**: PostCSS processing with Tailwind CSS
- **Font Optimization**: Next.js font optimization with custom fonts
- **Critical CSS**: CSS inlining with Critters for above-the-fold content
- **Lazy Loading**: Component-level lazy loading with Suspense boundaries
- **Audio Optimization**: Efficient audio loading and caching system

### Performance Metrics

- **Lighthouse Score**: 95+ across all categories
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Bundle Size**: Minimized JavaScript bundle with tree shaking
- **Image Loading**: Lazy loading with placeholder support and multiple formats
- **Smooth Scrolling**: 60fps smooth scrolling with momentum
- **Audio Performance**: Non-blocking audio loading and playback
- **Memory Usage**: Optimized memory footprint with proper cleanup

## SEO Features

### Search Engine Optimization

- **Meta Tags**: Comprehensive meta tag management
- **Structured Data**: Schema.org markup for rich snippets
- **Sitemap**: Automatic XML sitemap generation
- **Robots.txt**: Search engine directives
- **Canonical URLs**: Proper URL canonicalization

### Social Media

- **Open Graph**: Dynamic OG image generation
- **Twitter Cards**: Enhanced Twitter sharing
- **Social Sharing**: Built-in sharing functionality
- **Rich Previews**: Optimized social media previews

### Content Syndication

- **RSS Feed**: Automatic RSS feed generation
- **Content Updates**: Real-time content updates
- **Search Indexing**: Optimized for search engines

## Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack
npm run build        # Build for production with Turbopack
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint with comprehensive rules
npm run lint:fix     # Fix ESLint issues automatically
npm run format       # Format code with Prettier
```

### Code Standards

- **TypeScript**: Strict type checking enabled with comprehensive type coverage
- **ESLint**: Comprehensive linting rules including:
  - TypeScript ESLint
  - React Hooks rules
  - Import organization
  - Promise handling
  - Unicorn best practices
- **Prettier**: Consistent code formatting with custom configuration
- **Import Organization**: Automatic import sorting and organization

### Development Tools

- **Turbopack**: Ultra-fast bundling for development and production
- **Hot Reload**: Instant updates during development
- **TypeScript**: Full type safety with strict mode
- **Error Boundaries**: Comprehensive error handling and recovery
- **Sentry Integration**: Real-time error tracking and performance monitoring
- **Audio System**: Development-friendly audio management with hooks

### Testing & Quality Assurance

- **Error Boundaries**: Comprehensive error handling with fallback UI
- **Type Safety**: Full TypeScript coverage with strict type checking
- **Performance**: Lighthouse CI integration and performance monitoring
- **Accessibility**: WCAG compliance testing and keyboard navigation
- **Cross-browser**: Tested across modern browsers
- **Responsive Design**: Mobile-first approach with comprehensive breakpoints

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Other Platforms

- **Netlify**: Static site deployment
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

### Environment Variables

```env
NEXT_PUBLIC_BASE_URL=https://yashaswee.com
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=your-numeric-meta-pixel-id
NEXT_PUBLIC_CALCOM_URL=https://cal.com/yashaswee

# Mailchimp Configuration (for contact form)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
MAILCHIMP_DC=your_data_center_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here

# Password Protection (for protected routes)
PAGE_ACCESS_PASSWORD=your_password_here

# Sentry Configuration (optional)
SENTRY_DSN=your_sentry_dsn_here
SENTRY_ORG=your_sentry_org_here
SENTRY_PROJECT=your_sentry_project_here
SENTRY_AUTH_TOKEN=your_sentry_auth_token_here
```

#### Mailchimp Setup

To enable contact form functionality, you need to set up Mailchimp:

1. **Create a Mailchimp Account**: Sign up at [mailchimp.com](https://mailchimp.com)
2. **Get API Key**:
   - Go to Profile → Extras → API Keys
   - Create a new API key
3. **Get Data Center**:
   - The data center is the part after the last dash in your API key (e.g., `us21`)
4. **Get Audience ID**:
   - Go to Audience → Manage Audience → Settings → Audience name and defaults
   - Copy the Audience ID
5. **Set up Notifications**:
   - In Mailchimp, go to Audience → Settings → Audience name and defaults → Notifications
   - Enable "One-by-one" subscriber notifications to receive email alerts when someone submits the contact form

## Contributing

We welcome contributions to improve this portfolio. Here's how you can help:

### Development Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run lint && npm run build`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Guidelines

- Follow existing code style and patterns
- Add TypeScript types for new features
- Update documentation for significant changes
- Test your changes thoroughly

### Issue Reporting

- Use the issue template for bug reports
- Provide clear reproduction steps
- Include relevant system information
- Search existing issues before creating new ones

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Next.js Team**: For the amazing React framework
- **Vercel**: For hosting and deployment platform
- **Tailwind CSS**: For the utility-first CSS framework
- **Radix UI**: For accessible component primitives
- **Framer Motion**: For smooth animations
- **Community**: For inspiration and feedback

## Repository Status

This repository is actively maintained and regularly updated. Recent commits include:

- **Confetti System**: Added canvas-based confetti animations
- **Scroll Improvements**: Enhanced scroll-to-top and smooth scrolling functionality
- **Testimonials**: Implemented client testimonials with rating system
- **GitHub Integration**: Added dynamic GitHub contribution charts
- **Technology Showcase**: Enhanced project sections with technology displays
- **Accessibility**: Improved keyboard navigation and screen reader support
- **Performance**: Optimized image loading and bundle size
- **Error Handling**: Enhanced error boundaries and Sentry integration

## Support

For support, email career.yashaswee@gmail.com or create an issue on GitHub.

---

Built with Next.js, TypeScript, and Tailwind CSS. Deployed on Vercel.
