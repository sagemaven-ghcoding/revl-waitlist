# Revl Landing Page - Handoff Guide

## Quick Start for Claude

This is a landing page for Revl (functional eating app) built in Figma Make with React + Tailwind CSS v4.

### Current State
- ✅ Complete visual design implemented as full-section images from Figma
- ✅ 7 sections: Hero → Functional Eating → How It Works → Why Choose → Who It's For → FAQ → Final CTA
- ✅ Fully responsive (images scale naturally)
- ✅ All assets imported from Figma using `figma:asset` scheme

### File Structure
```
/src/app/App.tsx          - Main component (all sections)
/src/styles/fonts.css     - Montserrat font import
/src/styles/tailwind.css  - Tailwind v4 config
/package.json             - Dependencies
/src/imports/             - Figma assets
```

### Tech Stack
- React 18.3.1 + TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) - already installed
- Radix UI - already installed
- pnpm for package management

---

## What to Share with Claude

### Minimum (for simple tasks):
Just share the current code:
```
Here's my Revl landing page code. I need help with [specific task].

[paste /src/app/App.tsx]
```

### Recommended (for larger features):
Share these 2-3 files:
1. `/src/app/App.tsx` - Current implementation
2. Screenshot of the design (or describe what you want)
3. This handoff guide for context

---

## Common Development Tasks

### 1. Make the Waitlist Form Functional

**Prompt:**
```
I have this Revl landing page built in Figma Make. The final CTA section 
currently just shows a static image. I need to:

1. Extract the waitlist form from the image and make it interactive
2. Add email validation
3. Submit to [Supabase/Firebase/API endpoint]
4. Show success state after submission
5. Keep the same visual design from the image

Current code:
[paste App.tsx]
```

### 2. Add Animations & Interactions

**Prompt:**
```
This Revl landing page currently displays static images for each section. 
I want to add:

1. Smooth scroll-triggered fade-ins for each section
2. A parallax effect on the hero image
3. Hover effects on any clickable elements

Motion (Framer Motion) is already installed. Keep the exact same visual 
design - just add motion.

[paste App.tsx]
```

### 3. Make FAQ Interactive (Accordion)

**Prompt:**
```
The FAQ section is currently a static image. I need to:

1. Recreate the FAQ as an interactive accordion using Radix UI 
   (already installed)
2. Match the exact colors and styling from the image
3. Make questions expandable/collapsible
4. Keep the dark green background (#0b391e)

Current FAQ questions visible in the image:
[list the questions you see, or let Claude extract them]

[paste App.tsx and/or screenshot of FAQ section]
```

### 4. Connect to Supabase Backend

**Prompt:**
```
I need to connect this Revl landing page to Supabase for:

1. Waitlist email collection (with email validation)
2. Store submissions in a 'waitlist' table
3. Prevent duplicate emails
4. Show success/error states

The project is in Figma Make. Supabase is not yet set up.

[paste App.tsx]
```

### 5. Add Google Analytics / Tracking

**Prompt:**
```
Add Google Analytics 4 tracking to this Revl landing page:

1. Track page views
2. Track waitlist form submissions
3. Track scroll depth (to see how many people reach FAQ)

My GA4 measurement ID is: [YOUR-ID]

[paste App.tsx]
```

### 6. Recreate a Specific Section Interactively

**Prompt:**
```
The [Hero/FAQ/CTA] section is currently a static image. I need to rebuild 
it as interactive HTML/React components while matching the exact design.

Requirements:
- Extract text, colors, and layout from the image
- Make it fully responsive
- Add [specific interactivity like form, accordion, etc.]
- Use Tailwind CSS for styling

[paste App.tsx + attach screenshot of that section]
```

---

## Pro Tips for Working with Claude

### ✅ DO:
- Be specific about what section you want to modify
- Mention it's a Figma Make project (uses `figma:asset` imports)
- Share screenshots if the design is complex
- State if you want to preserve the exact visual design
- Mention available packages (Motion, Radix UI, etc.)

### ❌ DON'T:
- Ask to "improve the design" without specifics (Claude should match YOUR design)
- Forget to mention if form needs real backend vs mock
- Request features that would break the Figma Make environment

---

## Example: Full Handoff Message

```
I have a landing page for Revl (a functional eating app) built in Figma Make. 
It's currently displaying complete section images from my Figma design.

I need help making it interactive:

1. **Hero section** - Keep as image (it's perfect)
2. **Functional Eating** - Keep as image
3. **How It Works** - Keep as image  
4. **Why Choose** - Keep as image
5. **Who It's For** - Keep as image
6. **FAQ section** - Make this an accordion (questions expand/collapse)
7. **Final CTA** - Make the waitlist form functional with email validation

Tech context:
- Built in Figma Make (React + Tailwind v4)
- Motion and Radix UI already installed
- Images use figma:asset imports
- Backend: I'll handle this later, just use mock submission for now

Here's my current code:
[paste /src/app/App.tsx]

Can you help me build out the FAQ accordion and waitlist form while 
keeping everything else as-is?
```

---

## Assets Available

All section images are imported and ready to use:
- `imgHero` - Hero section
- `imgFunctionalEating` - Functional eating section
- `imgHowItWorks` - How it works section
- `imgWhyChoose` - Why choose section
- `imgWhoItsFor` - Who it's for section
- `imgFaq` - FAQ section
- `imgImageBeTheFirstToEatWithIntentionJoinTheRevlWaitlist` - Final CTA

---

## Getting Your Code

To get the current code to share with Claude:

**Option 1: Copy from File**
Open `/src/app/App.tsx` and copy all contents

**Option 2: In Chat**
Just ask me: "Show me the current App.tsx code to share with Claude"

---

## Next Steps

1. Decide what you want to build/change
2. Use one of the example prompts above (or write your own)
3. Share this handoff doc + App.tsx with Claude
4. Claude will help you develop the features!

**Remember:** Your Figma design is beautiful and complete. Most development 
will be about making specific sections interactive (forms, accordions, etc.) 
while preserving your exact visual design.
