# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js marketing landing page for Datawalt, a Business Intelligence company in Chile. The project uses a Pages Router architecture with TypeScript and is built on the T3 Stack foundation.

## Key Technologies & Architecture

- **Framework**: Next.js 15 with Pages Router (`src/pages/` structure)
- **TypeScript**: Strict configuration with path aliases (`~/*` maps to `./src/*`)
- **Styling**: Tailwind CSS 4.0 with custom fonts (Space Grotesk, LTT Recoleta, Refinder)
- **Forms**: React Phone Number Input for contact forms
- **Deployment**: Configured for Vercel with Spanish locale only

## Common Development Commands

```bash
# Development server with Turbo
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
npm run lint:fix

# Code formatting
npm run format:check
npm run format:write

# Combined check (linting + type checking)
npm run check

# Preview production build
npm run preview
```

## Architecture Structure

### Pages Structure
- `src/pages/index.tsx` - Main landing page with extensive SEO meta tags
- `src/pages/_app.tsx` - App wrapper with custom font loading
- `src/pages/_document.tsx` - HTML document structure
- `src/pages/api/contact.ts` - Contact form API endpoint

### Components Organization
All components are in `src/components/` and follow a flat structure:
- `Hero.tsx`, `Navbar.tsx`, `Footer.tsx` - Layout components
- `MainFeatures.tsx`, `Features.tsx` - Feature sections
- `Formulario.tsx` - Contact form component
- `Testimonios.tsx` - Customer testimonials
- `CTASection.tsx`, `FAQSection.tsx` - Marketing sections
- `Analytics.tsx` - Analytics tracking component

### Utilities & Helpers
- `src/utils/sendEmail.ts` - Email sending functionality
- `src/helpers/testimonios.ts` - Testimonials data
- `src/env.js` - Environment configuration

## Development Notes

### Font Configuration
The project uses three custom font families loaded locally:
- Space Grotesk (variable: `--font-space-grotesk`)
- LTT Recoleta (variable: `--font-lttrecoleta`) - Primary brand font
- Refinder (variable: `--font-refinder-local`)

### API Integration
- Contact form integrates with external Datawalt API at `datawalt.app`
- Uses base64-encoded API key from environment variables
- Sends prospect data and triggers email notifications

### SEO & Internationalization
- Configured for Spanish (Chile) locale only
- Extensive SEO meta tags and structured data
- Open Graph and Twitter Card integration
- Optimized for Chilean business market

### Environment Configuration
- Uses `@t3-oss/env-nextjs` for environment validation
- API keys stored in base64 format
- Development/production environment separation

## Testing

No test framework is currently configured in this project. When adding tests, consider the marketing nature of the site and focus on:
- Contact form functionality
- API endpoint validation  
- Component rendering
- SEO meta tag presence