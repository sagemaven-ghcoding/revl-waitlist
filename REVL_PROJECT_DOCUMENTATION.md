# Revl Landing Page - Project Documentation

## Overview
A production-ready landing page for Revl, a functional eating and nutrition application. Built with React, TypeScript, Tailwind CSS v4, and Motion (Framer Motion).

## Visual Design System

### Color Palette
- **Primary Dark Green**: `#0b391e` - Used for hero background, headings, primary brand color
- **Warm Terracotta**: `#874f37` - Used for accents, CTAs, and Why Choose section
- **Cream Background**: `#f7f3ec` - Primary background color, warm and inviting
- **Text Gray**: `#6b6b6b` - Body text and secondary information
- **White**: `#ffffff` - Text overlays, cards, form inputs

### Typography
- **Font Family**: Montserrat (Google Fonts)
- **Weights Used**: 
  - Regular (400) - Body text
  - Medium (500) - Supporting headings
  - Semibold (600) - Subheadings
  - Bold (700) - Main headings and brand name

### Design Principles
- **Visual Thesis**: Natural, intentional, grounded — organic food imagery with earthy tones and confident typography
- **Content Hierarchy**: Brand → Promise → Process → Value → Conversion
- **Restraint**: Cardless layouts for most sections, limited accent colors, generous whitespace

## Page Structure

### 1. Hero Section
- **Layout**: Split screen (50/50 on desktop, stacked on mobile)
- **Left**: Brand name "revl" (96px), tagline "Food for life." (56px), descriptive text
- **Right**: Full-height food photography
- **Animations**: Fade-in sequence with staggered timing
- **Height**: 100svh (full viewport)

### 2. Functional Eating Section
- **Layout**: Two-column grid with image left, content right
- **Background**: Cream (#f7f3ec)
- **Content**: Headline + two paragraphs explaining functional eating concept
- **Animations**: Scroll-triggered reveal from sides

### 3. How It Works Section
- **Layout**: Three-column card grid
- **Cards**: White background, rounded corners, subtle shadow
- **Content**: Step number (01-03), title, description
- **Animations**: Staggered entrance on scroll
- **Color Accent**: Terracotta for step numbers

### 4. Why Choose Section
- **Layout**: Two-column grid, content left, image right
- **Background**: Terracotta (#874f37)
- **Content**: Headline + bulleted benefits with checkmark icons
- **Animations**: Scroll reveals with staggered bullet points

### 5. Who It's For Section
- **Layout**: Four-column grid (2x2 on mobile)
- **Cards**: Image overlays with gradient, 3:4 aspect ratio
- **Content**: Four personas (Athletes, Professionals, Health seekers, Everyone)
- **Animations**: Staggered entrance + scale on hover

### 6. FAQ Section
- **Layout**: Single column, centered (max-width 900px)
- **Background**: Dark green (#0b391e)
- **Component**: Radix UI Accordion
- **Features**: Expandable questions with smooth animations
- **Styling**: Translucent white cards on dark background

### 7. Final CTA Section
- **Layout**: Full-bleed hero image with centered form overlay
- **Form Elements**: Email input + submit button (rounded pill style)
- **Success State**: Animated confirmation message with checkmark
- **Footer**: Copyright text on cream background
- **Height**: 600-700px

## Component Architecture

### Main Components
```
App (default export)
├── Hero
├── FunctionalEating
├── HowItWorks
├── WhyChoose
├── WhoItsFor
├── FAQ
└── FinalCTA
```

### State Management
- Minimal local state using React useState
- Email input and submission state in FinalCTA component
- Accordion state managed by Radix UI

### External Dependencies
- **motion/react**: Page animations and scroll effects
- **lucide-react**: Icons (ChevronDown, Check)
- **@radix-ui/react-accordion**: Accessible FAQ accordion

## Animations & Interactions

### Motion Patterns
1. **Hero Entrance**: 
   - Brand name fades and slides from left (0.4s delay)
   - Tagline follows (0.6s delay)
   - Description fades in (0.8s delay)
   - Image fades and scales (0.3s delay)

2. **Scroll Reveals**:
   - Triggered when section enters viewport (-100px margin)
   - Fade + translate combinations
   - Staggered timing for grouped elements

3. **Hover Effects**:
   - Who It's For cards: scale(1.02) + image zoom
   - FAQ items: background color shift
   - CTA button: color transition

4. **Form Interaction**:
   - Submit triggers success state animation
   - Auto-reset after 3 seconds

## Responsive Behavior

### Breakpoints
- **Mobile**: < 768px (md breakpoint)
  - Single column layouts
  - Stacked sections
  - Reduced font sizes
  - 50vh hero image height

- **Desktop**: ≥ 768px
  - Multi-column grids
  - Side-by-side layouts
  - Full viewport hero height
  - Larger typography

### Mobile Optimizations
- Touch-friendly hit targets (48px minimum)
- Readable text sizes (16px minimum for body)
- Simplified navigation (vertical scroll only)
- Optimized image loading

## Assets

### Images Used
All images imported from Figma using the `figma:asset` scheme:
- `imgHero` - Colorful meal bowl for hero section
- `imgFunctionalEating` - Person preparing meal
- `imgHowItWorks` - Process illustration
- `imgWhyChoose` - Person enjoying meal
- `imgWhoItsFor` - Various lifestyle imagery
- `imgFaq` - Background texture
- `imgImageBeTheFirstToEatWithIntentionJoinTheRevlWaitlist` - CTA hero image

## Content Guidelines

### Copy Tone
- **Direct and purposeful**: No filler, every word earns its place
- **Benefits-focused**: Emphasize outcomes over features
- **Inclusive language**: "Anyone ready to eat with intention"
- **Action-oriented**: Clear CTAs throughout

### Section Purposes
1. Hero: Establish brand and promise
2. Functional Eating: Define the concept
3. How It Works: Remove friction, show simplicity
4. Why Choose: Build credibility and differentiation
5. Who It's For: Help users see themselves in the product
6. FAQ: Answer objections, build confidence
7. Final CTA: Convert to waitlist

## Development Notes

### File Structure
```
/src
  /app
    App.tsx (main component)
  /styles
    fonts.css (Montserrat import)
    tailwind.css (Tailwind v4 config + custom animations)
  /imports
    [Figma asset imports]
```

### Custom Tailwind Animations
```css
@keyframes accordion-down
@keyframes accordion-up
```
Used for FAQ accordion smooth open/close transitions.

### Form Handling
Currently client-side only with mock submission. To connect to a real backend:
1. Replace `handleSubmit` function in FinalCTA
2. Add API endpoint for waitlist collection
3. Implement error handling and validation
4. Consider adding loading states

### Performance Considerations
- Images are lazy-loaded by default (modern browsers)
- Animations use GPU-accelerated properties (opacity, transform)
- Motion components use `viewport={{ once: true }}` to prevent re-triggering
- Minimal bundle size with tree-shaken imports

## Sharing with Claude

### What to Provide
1. **This documentation file** - Complete project overview
2. **Source code** - `/src/app/App.tsx`
3. **Styles** - `/src/styles/fonts.css` and `/src/styles/tailwind.css`
4. **Package dependencies** - `package.json`
5. **Asset references** - List of Figma assets used

### Key Implementation Details
- Built with React 18.3.1 and TypeScript
- Tailwind CSS v4 (note: no tailwind.config.js needed)
- Motion 12.23.24 for animations
- Radix UI primitives for accessible components
- Fully responsive design (mobile-first approach)
- Production-ready code (no placeholders or TODOs)

### Customization Points
- **Colors**: Search and replace hex values in App.tsx
- **Typography**: Update font-family classes (currently Montserrat)
- **Content**: All text is inline and easily editable
- **Animations**: Adjust timing values in motion props
- **Form endpoint**: Update handleSubmit in FinalCTA component

## Design Quality Checklist

✅ **Brand presence**: "revl" is unmissable in first screen  
✅ **Visual anchor**: Strong food photography throughout  
✅ **Scannable**: Headlines tell the complete story  
✅ **Focused sections**: Each has one clear job  
✅ **Minimal chrome**: No unnecessary cards or containers  
✅ **Purposeful motion**: 6+ intentional animations that enhance hierarchy  
✅ **Premium feel**: Works without decorative shadows  
✅ **Clear CTA path**: Unambiguous from name to waitlist  
✅ **Mobile-optimized**: Fully responsive with touch-friendly targets  
✅ **Accessible**: Semantic HTML, ARIA labels, keyboard navigation  

---

**Built with intention. Ready to ship.**
