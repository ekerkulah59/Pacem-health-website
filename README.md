# Pacem Health - Next.js Website

This is the Next.js version of the Pacem Health website, converted from a static HTML/CSS/JS site while preserving all content, colors, and layout exactly as specified.

## Features

- **Fully Responsive Design**: Mobile-first approach with responsive breakpoints
- **Interactive Components**: Mobile navigation, animated counters, hover effects
- **Modern React Components**: Reusable components for cards, headers, footers
- **Font Awesome Icons**: Complete icon set for UI elements
- **Smooth Animations**: Scroll-based animations and transitions
- **SEO Optimized**: Proper meta tags and structured content

## Project Structure

```
src/
├── app/
│   ├── about/page.js          # About page
│   ├── products/page.js       # Products page
│   ├── services/page.js       # Services page
│   ├── support/page.js        # Support page
│   ├── shop/page.js           # Shop page
│   ├── layout.js              # Root layout with Header/Footer
│   ├── page.js                # Homepage
│   └── globals.css            # Global styles + Tailwind
└── components/
    ├── Header.js              # Navigation header with mobile menu
    ├── Footer.js              # Site footer
    ├── SolutionCard.js        # Reusable solution cards
    ├── NewsCard.js            # News article cards
    └── MetricCard.js          # Animated metric counters
```

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Key Features Converted

- ✅ **Header & Navigation**: Mobile-responsive header with hamburger menu
- ✅ **Hero Section**: Full-screen hero with background image and overlay
- ✅ **Solution Cards**: Interactive grid of health solution cards
- ✅ **News Section**: Article cards with hover effects
- ✅ **Metrics Section**: Animated counters with intersection observer
- ✅ **Multi-section Layout**: Careers, investors, closing statement sections
- ✅ **Footer**: Comprehensive footer with social links
- ✅ **Responsive Design**: Fully responsive across all screen sizes
- ✅ **Custom CSS**: All original styling preserved with Tailwind integration

## Technologies Used

- Next.js 15.5.1
- React 19.1.0
- Tailwind CSS 4.0
- Font Awesome Icons
- CSS Animations & Transitions

## Deployment

The site can be deployed to Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
npm run start
```

## Original Design Preservation

All original colors, fonts, spacing, and visual elements have been preserved exactly as specified in the original HTML/CSS/JS codebase. The conversion maintains pixel-perfect accuracy while adding the benefits of React components and Next.js optimization.
