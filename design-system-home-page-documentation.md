# Design System Home Page Structure Documentation

## Overview

This document provides comprehensive documentation for the trauma-informed interface design system home page structure and layout, focusing on the systematic approach to creating safe, predictable, and empowering user interfaces.

**File Reference**: `src/index.html`  
**Last Updated**: August 2025

---

## Page Architecture

### Foundation Structure

The home page follows a **mobile-first responsive design** with a systematic container approach that ensures consistency across all screen sizes.

```html
<!-- Document Structure: src/index.html:1-12 -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Responsive viewport -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Typography system -->
    <link
      href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@400;500;600&display=swap"
      rel="stylesheet"
    />

    <!-- Tailwind CSS output -->
    <link rel="stylesheet" href="./output.css" />

    <title>Trauma-Informed Interface Design System</title>
  </head>
  <body class="bg-selenite-white-50 min-h-screen p-8"></body>
</html>
```

### Container System

All major sections use a **max-width container** (`max-w-4xl mx-auto`) that:

- Centers content horizontally
- Provides consistent 896px maximum width
- Maintains responsive behavior on smaller screens
- Ensures readability across all devices

---

## Layout Structure

### 1. Header Section

The header implements a **centered, hierarchical structure** that establishes brand identity and clear messaging.

#### Logomark Container

```html
<!-- Logomark: src/index.html:88-94 -->
<div class="flex flex-col items-center justify-center mb-8">
  <img
    src="./assets/dgl-logomark.svg"
    alt="Dr. G's Lab Logomark"
    class="h-20 w-auto md:h-28"
  />
</div>
```

**Design Principles Applied**:

- **Predictability**: Consistent logo placement across pages
- **Spaciousness**: Ample margin (`mb-8`) for visual breathing room
- **Responsive Design**: Scales from 80px (mobile) to 112px (desktop)

#### Primary Heading

```html
<!-- Main Heading: src/index.html:95-99 -->
<h1
  class="font-playfair font-bold text-azurite-blue-900 text-h1-mobile md:text-h1-tablet lg:text-h1-desktop text-center mb-4"
>
  Trauma-informed interface design system
</h1>
```

**Typography Implementation**:

- **Font**: Playfair Display Black (serif) for warmth and approachability
- **Color**: Azurite Blue 900 (#284251) for trust and stability
- **Scale**: Responsive sizing across three breakpoints
- **Hierarchy**: Clear visual prominence with proper semantic structure

#### Subtitle

```html
<p class="font-montserrat text-grey-800 text-body text-center mb-8">
  A comprehensive design system for creating safe, predictable, and empowering
  user interfaces
</p>
```

**Content Strategy**:

- **Clarity**: Direct, non-pressuring language
- **Purpose**: Communicates the system's trauma-informed mission
- **Typography**: Montserrat for optimal readability

### 2. Main Content Section

The main content area uses a **gradient card design** that creates visual interest while maintaining accessibility.

#### Hero Card Container

```html
<!-- Hero Card: -->
<div
  class="bg-gradient-to-tr from-azurite-blue-100 via-selenite-white-100 to-chrysocolla-green-100 rounded-lg border border-grey-200 p-8 md:p-12 lg:p-16"
></div>
```

**Visual Design Elements**:

- **Background**: Gentle gradient using mineral-inspired colors
- **Border**: Subtle Grey 200 for definition without harsh lines
- **Padding**: Progressive responsive spacing (32px → 48px → 64px)
- **Corners**: Rounded (`rounded-lg`) for softness and approachability

#### Content Container

```html
<!-- Content Structure: -->
<div class="max-w-3xl mx-auto text-center">
  <div class="space-y-8">
    <!-- Welcome text and CTA button -->
  </div>
</div>
```

**Layout Principles**:

- **Constraint**: 768px max-width for optimal reading length
- **Spacing**: Consistent 32px vertical rhythm (`space-y-8`)
- **Alignment**: Center-aligned for focused attention

#### Welcome Text

```html
<!-- Welcome Message -->
<p class="font-montserrat text-grey-800 text-body-large leading-relaxed">
  Welcome to Dr. G's Lab Trauma-informed interface design system. We prioritize
  user safety and comfort through gentle transitions, clear navigation, and
  supportive messaging.
</p>
```

**Content Approach**:

- **Tone**: Welcoming and supportive without being clinical
- **Typography**: Large body text with relaxed line height for comfort
- **Message**: Clearly communicates trauma-informed principles

#### Call-to-Action Button

```html
<!-- Primary CTA: src/index.html:119-158 -->
<div class="flex justify-center">
  <a href="./components/atomic-structure.html" class="inline-block">
    <div x-data="primaryButton({ label: 'Explore components' })">
      <!-- Interactive button component -->
    </div>
  </a>
</div>
```

**Interactive Design**:

- **Size**: Large touch targets with generous padding
- **Color**: Chrysocolla Green for progress and growth
- **States**: Hover scaling (`hover:scale-[1.02]`) for gentle interaction
- **Animation**: Arrow slides in on hover for visual feedback
- **Accessibility**: ARIA labels and keyboard focus states

### 3. Footer Section (`src/index.html:165-179`)

The footer provides **attribution and branding** with a clean, minimal approach.

```html
<!-- Footer: src/index.html:165-179 -->
<footer class="max-w-4xl mx-auto mt-16 pt-8 border-t border-grey-200">
  <div
    class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
  >
    <p class="font-montserrat text-grey-600 text-small">
      Trauma-informed interfaces is a project of Dr. G's Lab in collaboration
      with Festa Design Studio
    </p>
    <img
      src="./assets/dgl-logomark.svg"
      alt="Dr. G's Lab Logomark"
      class="h-6"
    />
  </div>
</footer>
```

**Layout Strategy**:

- **Separation**: Top border for clear content boundaries
- **Responsive**: Stacks vertically on mobile, horizontal on desktop
- **Balance**: Attribution text balanced with small logomark
- **Spacing**: Generous top margin (`mt-16`) for visual separation

---

## Design System Implementation

### Color Palette in Use

The home page demonstrates the **mineral-inspired color system**:

| Color                           | Usage                        | Location             |
| ------------------------------- | ---------------------------- | -------------------- |
| **Azurite Blue** (#284251)      | Primary headings, navigation | `src/index.html:96`  |
| **Chrysocolla Green** (#264c52) | CTAs, progress indicators    | `src/index.html:128` |
| **Selenite White** (#f6f0e9)    | Primary background           | `src/index.html:13`  |
| **Grey 800**                    | Body text                    | `src/index.html:100` |
| **Grey 200**                    | Subtle borders               | `src/index.html:108` |

### Typography Hierarchy

The page implements a **systematic typography scale**:

```css
/* Typography Implementation */
.text-h1-mobile     /* 28px - Mobile headline */
/* 28px - Mobile headline */
.text-h1-tablet     /* 32px - Tablet headline */  
.text-h1-desktop    /* 36px - Desktop headline */
.text-body          /* 16px - Standard body text */
.text-body-large    /* 18px - Emphasized content */
.text-small; /* 14px - Footer attribution */
```

### Spacing System

All spacing follows the **8px grid system**:

- `p-8` = 32px - Base body padding
- `mb-8` = 32px - Section separation
- `space-y-8` = 32px - Vertical rhythm
- `mt-16` = 64px - Major section separation

### Responsive Breakpoints

The layout adapts across **three main breakpoints**:

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1439px
- **Desktop**: 1440px+

---

## Trauma-Informed Design Principles

### 1. Safety & Predictability

- **Consistent Layout**: All major sections follow the same container pattern
- **Gentle Transitions**: 300ms animations provide smooth, non-jarring interactions
- **Visual Hierarchy**: Clear content structure reduces cognitive load

### 2. User Control

- **Clear Navigation**: Single, prominent call-to-action reduces decision paralysis
- **Accessible Targets**: Buttons meet 44px minimum touch target requirements
- **Hover Feedback**: Interactive elements provide clear state changes

### 3. Clear Communication

- **Supportive Language**: "Welcome" and "safe" messaging without clinical tone
- **Purpose-Driven**: Content clearly explains the system's trauma-informed mission
- **Non-Pressuring CTAs**: "Explore" rather than "must" or "need" language

### 4. Spaciousness

- **White Space**: Generous margins and padding throughout
- **Reading Comfort**: Content constrained to optimal line lengths
- **Visual Breathing Room**: Gradients and soft borders reduce visual tension

### 5. Emotional Support

- **Warm Colors**: Mineral-inspired palette evokes natural, calming elements
- **Soft Shapes**: Rounded corners throughout reduce visual sharpness
- **Approachable Typography**: Serif headlines provide warmth and personality

---

## Technical Implementation Notes

### Alpine.js Integration

The page uses **Alpine.js** for:

- Button state management (`src/index.html:182`)
- Hover interactions and animations
- Responsive behavior handling

### CSS Architecture

- **Tailwind CSS**: All styling via utility classes
- **Custom Properties**: Mineral color palette defined in Tailwind config
- **No Custom CSS**: Maintains systematic approach to styling

### Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **ARIA Labels**: Interactive elements include descriptive labels
- **Focus States**: Keyboard navigation fully supported
- **Color Contrast**: All text meets WCAG AA standards

### Performance Considerations

- **Single CSS File**: All styles compiled to one optimized file
- **Web Fonts**: Loaded via Google Fonts with display swap
- **Minimal JavaScript**: Only Alpine.js for essential interactions

---

## Maintenance Guidelines

### When Adding New Content

1. **Follow Container Pattern**: Use `max-w-4xl mx-auto` for all major sections
2. **Maintain Spacing**: Apply consistent 8px grid spacing
3. **Use Color System**: Only use defined mineral color palette
4. **Test Responsively**: Ensure content works across all three breakpoints

### Code Style Conventions

- **Semantic HTML**: Always use appropriate HTML elements
- **Tailwind Classes**: Maintain consistent utility class ordering
- **Accessibility**: Include ARIA labels for all interactive elements
- **Comments**: Document any custom functionality or complex interactions

This documentation serves as the foundation for maintaining consistency and trauma-informed principles across all components in the design system.

---

## Atomic Structure Page Documentation

### Overview

The atomic structure page (`src/components/atomic-structure.html`) provides a comprehensive overview of the design system's **Atomic Design methodology**, presenting the hierarchical structure of components from basic design foundations to complete page frameworks.

### Page Architecture

#### Header Structure (`src/components/atomic-structure.html:15-49`)

The header follows a **different layout pattern** from the home page, optimized for navigation within the component library:

```html
<!-- Navigation Header: src/components/atomic-structure.html:17-34 -->
<div class="flex items-center justify-between mb-8">
  <a href="/src/index.html" class="flex items-center space-x-2">
    <img
      src="/src/assets/dgl-logomark.svg"
      alt="Dr. G's Lab Logo"
      class="h-20 w-auto md:h-28"
    />
  </a>
  <nav>
    <a
      href="/src/index.html"
      class="text-azurite-blue bg-transparent font-medium py-3 px-6 sm:py-2 sm:px-4 rounded-md transition-all duration-300 hover:bg-azurite-blue-50 hover:text-azurite-blue-700 focus:outline-none focus:ring-4 focus:ring-azurite-blue-200 active:bg-azurite-blue-100 text-base sm:text-sm underline underline-offset-2"
    >
      ← Back to Main
    </a>
  </nav>
</div>
```

**Design Differences from Home Page**:

- **Layout**: Horizontal logo/navigation vs. centered logo
- **Navigation**: Prominent "Back to Main" link for clear exit path
- **Space Efficiency**: More compact header for content focus

#### Breadcrumb Navigation (`src/components/atomic-structure.html:52-71`)

```html
<!-- Breadcrumb: src/components/atomic-structure.html:52-71 -->
<nav
  aria-label="Breadcrumb"
  class="mb-2xl inline-block bg-selenite-white-100 rounded-md shadow-soft p-2"
>
  <ol class="flex items-center space-x-2 text-sm font-montserrat text-grey-700">
    <li>
      <a href="/src/index.html" class="hover:underline text-azurite-blue-600"
        >Home</a
      >
    </li>
    <li aria-hidden="true">/</li>
    <li class="text-grey-500" aria-current="page">
      Interface Design Structure
    </li>
  </ol>
</nav>
```

**Trauma-Informed Features**:

- **Clear Navigation**: Shows exact location in site hierarchy
- **Predictable Pattern**: Standard breadcrumb structure
- **Accessibility**: Proper ARIA labels and semantic markup

### Atomic Design Methodology Implementation

The page presents **five distinct component levels** in a card-based grid layout:

#### 1. **Design Foundations** (Atoms) (`src/components/atomic-structure.html:87-141`)

```html
<!-- Atoms Card: src/components/atomic-structure.html:87-141 -->
<div
  class="bg-selenite-white-100 rounded-lg border border-grey-200 p-8 hover:shadow-soft transition-all duration-300"
>
  <div class="flex flex-col items-center text-center space-y-6">
    <div class="bg-azurite-blue-50 p-6 rounded-full">
      <svg class="w-16 h-16 text-azurite-blue-600" viewBox="0 0 24 24">
        <!-- Layered stack icon representing atomic structure -->
      </svg>
    </div>
    <h3
      class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop"
    >
      Design foundations
    </h3>
    <p class="font-montserrat text-grey-800 text-body">
      Basic tokens and elements that defines core system.
    </p>
    <div class="w-full">
      <a href="/src/components/atoms/design-foundations.html">
        <button
          class="w-full text-azurite-blue bg-transparent font-medium py-3 px-6 sm:py-2 sm:px-4 rounded-md transition-all duration-300 hover:bg-azurite-blue-50 hover:text-azurite-blue-700 focus:outline-none focus:ring-4 focus:ring-azurite-blue-200 active:bg-azurite-blue-100 text-base sm:text-sm underline underline-offset-2"
        >
          Explore design foundations
        </button>
      </a>
    </div>
  </div>
</div>
```

**Visual Design Elements**:

- **Color**: Azurite Blue theming for foundational elements
- **Icon**: Layered stack representing atomic building blocks
- **Status**: Active and navigable (full opacity)

#### 2. **Building Blocks** (Molecules) (`src/components/atomic-structure.html:144-197`)

```html
<!-- Building Blocks Card: Similar structure with Chrysocolla Green theming -->
<div class="bg-chrysocolla-green-50 p-6 rounded-full">
  <svg class="w-16 h-16 text-chrysocolla-green" viewBox="0 0 24 24">
    <!-- Same layered icon with different color -->
  </svg>
</div>
<h3>Building blocks</h3>
<p>Molecular components combining design foundations that work together.</p>
```

**Visual Design Elements**:

- **Color**: Chrysocolla Green for growth and combination
- **Status**: Active and navigable
- **Purpose**: Combines atoms into functional components

#### 3. **Narrative Sections** (Organisms) (`src/components/atomic-structure.html:200-254`)

```html
<!-- Organisms Card: src/components/atomic-structure.html:200-254 -->
<div
  class="bg-selenite-white-100 rounded-lg border border-grey-200 p-8 hover:shadow-soft transition-all duration-300 opacity-50"
>
  <div class="bg-rhodochrosite-rose-50 p-6 rounded-full">
    <svg class="w-16 h-16 text-rhodochrosite-rose" viewBox="0 0 24 24">
      <!-- Layered icon with rose theming -->
    </svg>
  </div>
  <h3>Narrative sections</h3>
  <p>Complex UI components that combines building blocks together.</p>
  <button
    disabled
    class="w-full border-2 border-grey-300 text-grey-400 bg-transparent font-medium py-2.5 px-5 sm:py-1.5 sm:px-3.5 rounded-md shadow-gentle text-base sm:text-sm cursor-not-allowed opacity-60"
  >
    Coming Soon
  </button>
</div>
```

**Visual Design Elements**:

- **Color**: Rhodochrosite Rose for complex, human-centered components
- **Status**: Coming soon (50% opacity, disabled button)
- **Purpose**: Complex combinations of molecules

#### 4. **Page Frameworks** (Templates) (`src/components/atomic-structure.html:257-312`)

```html
<!-- Templates Card: src/components/atomic-structure.html:257-312 -->
<div class="bg-grey-100 p-6 rounded-full">
  <svg class="w-16 h-16 text-grey-600" viewBox="0 0 24 24">
    <!-- Neutral grey theming for templates -->
  </svg>
</div>
<h3>Page frameworks</h3>
<p>Trauma-informed-page layouts that combines complex UI narratives.</p>
```

**Visual Design Elements**:

- **Color**: Neutral grey for structural templates
- **Status**: Coming soon (disabled)
- **Purpose**: Page-level layout structures

#### 5. **Content Realities** (Pages) (`src/components/atomic-structure.html:315-370`)

```html
<!-- Pages Card: src/components/atomic-structure.html:315-370 -->
<h3>Content realities</h3>
<p>The final, context-rich version of the product with all copy in place</p>
```

**Visual Design Elements**:

- **Color**: Neutral grey theming
- **Status**: Coming soon (disabled)
- **Purpose**: Final implementation with real content

### Grid Layout System

The atomic structure uses a **responsive card grid**:

```html
<!-- Grid Container: src/components/atomic-structure.html:85 -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-8"></div>
```

**Layout Behavior**:

- **Mobile**: Single column stacked layout
- **Desktop**: Two-column grid with 32px gaps
- **Cards**: Equal height with consistent padding (32px)

### Card Component Pattern

Each atomic level follows a **consistent card structure**:

1. **Container**: Background, border, padding, hover effects
2. **Icon Section**: Colored circular background with SVG icon
3. **Content Section**: Title, description, and action button
4. **Action Button**: Either active link or disabled "Coming Soon"

### Visual Hierarchy and Status Indication

The design uses **opacity and color** to indicate development status:

| Component Level    | Status      | Visual Treatment | Color Theme        |
| ------------------ | ----------- | ---------------- | ------------------ |
| Design Foundations | Active      | Full opacity     | Azurite Blue       |
| Building Blocks    | Active      | Full opacity     | Chrysocolla Green  |
| Narrative Sections | Coming Soon | 50% opacity      | Rhodochrosite Rose |
| Page Frameworks    | Coming Soon | 50% opacity      | Neutral Grey       |
| Content Realities  | Coming Soon | 50% opacity      | Neutral Grey       |

### Trauma-Informed Design Implementation

#### **Safety & Predictability**

- **Consistent Layout**: All cards follow identical structure
- **Clear Status**: Visual indicators show what's available vs. coming soon
- **Gentle Transitions**: Hover effects use consistent 300ms duration

#### **User Control**

- **Clear Navigation**: Breadcrumbs and back button provide escape routes
- **Non-Pressuring Language**: "Explore" vs. demanding language
- **Progressive Disclosure**: Shows system structure without overwhelming

#### **Clear Communication**

- **Descriptive Titles**: Each level clearly explains its purpose
- **Supportive Messaging**: "Coming Soon" vs. "Unavailable" or "Disabled"
- **Visual Metaphors**: Layered icons represent building/combining concept

#### **Spaciousness**

- **Generous Spacing**: 32px gaps between cards and internal padding
- **Breathing Room**: Icons have substantial padding in circular backgrounds
- **Comfortable Reading**: Text spacing optimized for comprehension

This atomic structure page effectively communicates the design system's methodical approach while maintaining trauma-informed principles throughout the user experience.
