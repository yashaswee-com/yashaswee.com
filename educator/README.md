# Educator Portfolio

A modern, high-performance portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases professional achievements, projects, and skills with a focus on performance, SEO, and user experience.

## Table of Contents

- [About](#about)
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
- Featured projects and technical work
- Educational journey and certifications
- Skills and technology expertise
- Contact information and social links

## Features

### Core Functionality

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Dark/Light Theme**: System preference detection with manual override and keyboard shortcut (Cmd+K / Ctrl+K)
- **Interactive Components**: Smooth animations and micro-interactions
- **Performance Optimized**: Fast loading times and smooth scrolling
- **Accessibility**: WCAG compliant with keyboard navigation support
   
### Content Management

- **Dynamic Content**: Type-safe data structures with TypeScript
- **Image Optimization**: Cloudinary integration with multiple formats
- **SEO Ready**: Comprehensive meta tags and structured data
- **Social Sharing**: Open Graph and Twitter Card support

### Developer Experience

- **TypeScript**: Full type safety throughout the application
- **ESLint & Prettier**: Consistent code formatting and linting
- **Component Library**: Reusable UI components with Radix UI
- **Configuration System**: Centralized settings and environment management

## Tech Stack

### Frontend

- **Next.js 15.5.0**: React framework with App Router
- **React 19.1.1**: UI library with latest features
- **TypeScript 5**: Type-safe development
- **Tailwind CSS 4.1.12**: Utility-first CSS framework
- **Framer Motion 12.23.12**: Animation library

### UI Components

- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **React Icons**: Additional icon sets
- **Class Variance Authority**: Component variant management

### Development Tools

- **ESLint**: Code linting with multiple plugins
- **Prettier**: Code formatting
- **PostCSS**: CSS processing
- **Turbopack**: Fast bundling (development)

### Performance & SEO

- **Next.js Image Optimization**: Automatic image optimization
- **Dynamic OG Images**: Server-side generated social media images
- **RSS Feed**: Automatic content syndication
- **Sitemap Generation**: Search engine optimization

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/career-yashaswee/educator-portfolio.git
cd educator-portfolio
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
NEXT_PUBLIC_BASE_URL=https://yashaswee.in
NEXT_PUBLIC_GA_ID=your-google-analytics-id
NEXT_PUBLIC_GTM_ID=your-google-tag-manager-id

# Mailchimp Configuration (for contact form)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
MAILCHIMP_DC=your_data_center_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here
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
educator/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── og/                   # Open Graph image generation
│   │   └── rss/                  # RSS feed endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── not-found.tsx             # 404 page
│   ├── robots.ts                 # Robots.txt generation
│   └── sitemap.ts                # Sitemap generation
├── components/                    # React components
│   ├── folio/                    # Portfolio-specific components
│   ├── ui/                       # Reusable UI components
│   ├── aceternity/               # Aceternity UI components
│   ├── magicui/                  # Magic UI components
│   ├── seo.tsx                   # SEO component
│   └── error-boundary.tsx        # Error boundary
├── data/                         # Content and configuration
│   ├── achievements.ts           # Achievement data
│   ├── certifications.ts         # Certification data
│   ├── constants.tsx             # Site constants
│   ├── education.ts              # Education data
│   ├── project.ts                # Project data
│   └── ...                       # Other data files
├── lib/                          # Utility functions
│   ├── config.ts                 # Configuration management
│   ├── utils.ts                  # Utility functions
│   ├── cloudinary.ts             # Cloudinary integration
│   └── filtering.ts              # Data filtering utilities
├── types/                        # TypeScript type definitions
│   ├── config.types.ts           # Configuration types
│   ├── content.types.ts          # Content types
│   └── index.ts                  # Type exports
├── public/                       # Static assets
│   ├── fonts/                    # Custom fonts
│   └── ...                       # Other static files
└── templates/                    # Documentation templates
```

## Configuration

The application uses a centralized configuration system in `lib/config.ts`:

### Base Configuration

```typescript
export const config = {
  baseURL: "https://yashaswee.in",
  routes: { "/": true, "/about": true, "/contact": true },
  display: { location: true, time: true, themeSwitcher: true },
  theme: { defaultTheme: "system", enableSystem: true },
  performance: { enableTurbopack: true, imageOptimization: {...} },
  seo: { defaultTitle: "...", keywords: [...], openGraph: {...} },
  socialSharing: { display: true, platforms: {...} },
  analytics: { googleAnalytics: "", googleTagManager: "" },
  content: { enableRSS: true, enableSitemap: true, enableOGImages: true }
};
```

### Customization

1. Update `lib/config.ts` for global settings
2. Modify `data/constants.tsx` for content
3. Customize components in `components/`
4. Add new pages in `app/`

## Performance

### Optimizations

- **Turbopack**: Fast bundling for development
- **Image Optimization**: Multiple formats (WebP, AVIF) with responsive sizing
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Analysis**: Optimized package imports
- **Caching**: Strategic caching for static assets

### Performance Metrics

- **Lighthouse Score**: 95+ across all categories
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Bundle Size**: Minimized JavaScript bundle
- **Image Loading**: Lazy loading with placeholder support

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
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format code with Prettier
```

### Code Standards

- **TypeScript**: Strict type checking enabled
- **ESLint**: Comprehensive linting rules
- **Prettier**: Consistent code formatting
- **Import Organization**: Automatic import sorting

### Testing

- **Error Boundaries**: Comprehensive error handling
- **Type Safety**: Full TypeScript coverage
- **Performance**: Lighthouse CI integration
- **Accessibility**: WCAG compliance testing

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
NEXT_PUBLIC_BASE_URL=https://yashaswee.in
NEXT_PUBLIC_GA_ID=your-google-analytics-id
NEXT_PUBLIC_GTM_ID=your-google-tag-manager-id

# Mailchimp Configuration (for contact form)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
MAILCHIMP_DC=your_data_center_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here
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

## Support

For support, email career.yashaswee@gmail.com or create an issue on GitHub.

---

Built with Next.js, TypeScript, and Tailwind CSS. Deployed on Vercel.
