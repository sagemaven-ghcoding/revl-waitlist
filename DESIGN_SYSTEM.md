# Revl Design System

## Brand Identity

### Logo & Typography
- **Brand Name**: revl (lowercase)
- **Brand Font**: Montserrat Bold, 96px on desktop, 72px on mobile
- **Brand Color**: White on dark green background

### Tagline
- **Text**: "Food for life."
- **Font**: Montserrat Semibold, 56px on desktop, 40px on mobile

## Color System

### Primary Colors
```css
--color-primary-dark: #0b391e;    /* Dark forest green - hero, headers */
--color-primary-light: #f7f3ec;   /* Warm cream - backgrounds */
--color-accent: #874f37;          /* Terracotta - CTAs, accents */
```

### Neutral Colors
```css
--color-text-primary: #0b391e;    /* Dark green for headings */
--color-text-body: #6b6b6b;       /* Gray for body text */
--color-white: #ffffff;           /* Text overlays, cards */
```

### Usage Guidelines
- **Dark Green (#0b391e)**: Hero backgrounds, primary headings, FAQ section
- **Cream (#f7f3ec)**: Page background, light sections
- **Terracotta (#874f37)**: Primary CTAs, step numbers, "Why Choose" section
- **Gray (#6b6b6b)**: Body copy, supporting text, footer
- **White**: Text over dark backgrounds, card backgrounds, form inputs

## Typography Scale

### Headings
```css
/* Hero Brand */
font-family: 'Montserrat', sans-serif;
font-weight: 700;
font-size: 96px (desktop) / 72px (mobile);
line-height: 0.9;

/* Hero Tagline */
font-size: 56px (desktop) / 40px (mobile);
font-weight: 600;
line-height: 1.1;

/* Section Headings (H2) */
font-size: 52px (desktop) / 40px (mobile);
font-weight: 700;
line-height: 1.1;

/* Card Headings (H3) */
font-size: 22px;
font-weight: 600;
line-height: 1.3;

/* Step Numbers */
font-size: 28px;
font-weight: 700;
color: #874f37;
```

### Body Text
```css
/* Primary Body */
font-size: 16px;
font-weight: 400;
line-height: 1.7;
color: #6b6b6b;

/* Large Body (CTA sections) */
font-size: 18px;
font-weight: 400;
line-height: 1.6;

/* Small Text (Footer) */
font-size: 14px;
font-weight: 400;
line-height: 1.5;
```

## Spacing System

### Section Padding
```css
/* Vertical Section Spacing */
--spacing-section-mobile: 80px (20 * 4);
--spacing-section-desktop: 128px (32 * 4);

/* Container Max Widths */
--container-default: 1200px;
--container-narrow: 900px;
--container-hero: 1400px;
```

### Component Spacing
```css
/* Card Padding */
--card-padding: 32px;

/* Grid Gaps */
--gap-small: 24px;
--gap-medium: 48px;
--gap-large: 64px;
```

## Components

### Buttons

#### Primary CTA
```tsx
<button className="px-8 py-4 bg-[#874f37] text-white rounded-full 
                 font-['Montserrat',sans-serif] font-semibold text-[16px] 
                 hover:bg-[#6d3f2d] transition-colors duration-300">
  Join waitlist
</button>
```

### Cards

#### White Content Card (How It Works)
```tsx
<div className="bg-white rounded-2xl p-8 shadow-sm">
  {/* Content */}
</div>
```

#### Image Overlay Card (Who It's For)
```tsx
<div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 
                  via-black/30 to-transparent" />
  <img className="absolute inset-0 w-full h-full object-cover" />
  {/* Text content */}
</div>
```

#### Translucent Card (FAQ)
```tsx
<div className="bg-white/5 rounded-xl border border-white/10">
  {/* Content */}
</div>
```

### Form Elements

#### Email Input
```tsx
<input 
  type="email"
  className="flex-1 px-6 py-4 rounded-full 
           font-['Montserrat',sans-serif] text-[16px] 
           bg-white text-[#0b391e] placeholder:text-[#6b6b6b] 
           focus:outline-none focus:ring-2 focus:ring-white/50"
  placeholder="Enter your email"
/>
```

### Icons

#### Checkmark (Benefits Lists)
```tsx
<div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
  <Check className="w-4 h-4 text-white" />
</div>
```

#### Chevron (Accordion)
```tsx
<ChevronDown className="w-5 h-5 text-white/70 
                       transition-transform duration-300 
                       group-data-[state=open]:rotate-180" />
```

## Layout Patterns

### Full-Bleed Hero
```tsx
<section className="relative min-h-[100svh] w-full overflow-hidden">
  <div className="w-full max-w-[1400px] mx-auto grid md:grid-cols-2">
    {/* Content */}
  </div>
</section>
```

### Standard Section
```tsx
<section className="relative w-full bg-[#f7f3ec] py-20 md:py-32">
  <div className="max-w-[1200px] mx-auto px-8 md:px-16">
    {/* Content */}
  </div>
</section>
```

### Two-Column Layout
```tsx
<div className="grid md:grid-cols-2 gap-12 items-center">
  <div>{/* Column 1 */}</div>
  <div>{/* Column 2 */}</div>
</div>
```

### Three-Column Grid
```tsx
<div className="grid md:grid-cols-3 gap-8 md:gap-12">
  {items.map(item => <div key={item.id}>{/* Card */}</div>)}
</div>
```

## Animation Principles

### Timing Functions
```css
/* Entrance Animations */
duration: 0.6s - 0.8s
ease: ease-out (default)
delay: Stagger by 0.1s - 0.15s for groups

/* Hover Effects */
duration: 0.3s - 0.5s
ease: ease-in-out

/* Scroll Triggers */
viewport-margin: -100px (trigger before fully visible)
once: true (don't retrigger on scroll up)
```

### Common Patterns

#### Fade & Slide Up
```tsx
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

#### Fade & Slide Horizontal
```tsx
initial={{ opacity: 0, x: -30 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true, margin: "-100px" }}
transition={{ duration: 0.7 }}
```

#### Scale on Hover
```tsx
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.3 }}
```

## Imagery Guidelines

### Image Treatment
- **Aspect Ratios**: 
  - Hero: ~16:9 or wider
  - Content blocks: ~4:3
  - Persona cards: 3:4 (portrait)
  
- **Quality**: High-resolution, authentic food photography
- **Style**: Natural lighting, warm tones, in-situ shots
- **Overlays**: Dark gradients for text readability (black/70 to transparent)

### Image Optimization
- Use `object-cover` for consistent cropping
- Add `loading="lazy"` for below-fold images
- Provide alt text for accessibility

## Accessibility Standards

### Color Contrast
- White text on #0b391e: AAA (>7:1)
- Dark text on #f7f3ec: AA (>4.5:1)
- White text on #874f37: AA (>4.5:1)

### Interactive Elements
- Minimum tap target: 44x44px (mobile)
- Focus states: 2px ring, visible outline
- Keyboard navigation: Full support via Radix UI

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark regions (section, nav, footer)
- Form labels and aria-labels where needed

## Responsive Breakpoints

### Mobile First Approach
```css
/* Base Styles: 0-767px */
- Single column layouts
- 20px horizontal padding
- 80px vertical section padding
- Smaller typography scale

/* Medium & Up: 768px+ */
- Multi-column grids
- 64px horizontal padding (max)
- 128px vertical section padding
- Full typography scale
```

### Key Adjustments by Breakpoint
- **Hero**: 50vh height on mobile → 100svh on desktop
- **Grids**: Stack to 2-3-4 columns
- **Typography**: Scale from -30% to base
- **Spacing**: Reduce padding by ~40% on mobile

## Design Tokens (Future CSS Variables)

For future iteration, consider extracting to CSS variables:

```css
:root {
  /* Colors */
  --revl-green-dark: #0b391e;
  --revl-cream: #f7f3ec;
  --revl-terracotta: #874f37;
  --revl-gray: #6b6b6b;
  
  /* Typography */
  --font-primary: 'Montserrat', sans-serif;
  
  /* Spacing */
  --space-section-mobile: 5rem;
  --space-section-desktop: 8rem;
  
  /* Radii */
  --radius-sm: 0.75rem;
  --radius-md: 1rem;
  --radius-lg: 1.5rem;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

---

## Quick Reference: Class Combinations

### Standard Section Header
```tsx
className="font-['Montserrat',sans-serif] font-bold text-[#0b391e] 
           text-[40px] md:text-[52px] leading-[1.1] mb-16 text-center"
```

### Body Paragraph
```tsx
className="font-['Montserrat',sans-serif] font-normal text-[#6b6b6b] 
           text-[16px] leading-[1.7]"
```

### Rounded Card
```tsx
className="bg-white rounded-2xl p-8 shadow-sm"
```

### CTA Button
```tsx
className="px-8 py-4 bg-[#874f37] text-white rounded-full 
           font-['Montserrat',sans-serif] font-semibold text-[16px] 
           hover:bg-[#6d3f2d] transition-colors duration-300"
```

---

**Design System Version**: 1.0  
**Last Updated**: April 2026  
**Maintained by**: Revl Design Team
