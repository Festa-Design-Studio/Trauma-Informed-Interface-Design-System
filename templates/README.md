# Page Structure Template for Trauma-Informed UI

This template provides a systematic approach for creating component pages at any atomic structure level in the Trauma-Informed UI documentation.

## Emergency Exit Button (Alpine.js Enhanced)

### Interactive Features
- **Alpine.js Integration**: Uses lightweight Alpine.js for reactive interactivity
- **Responsive Sizing**: Button adapts to screen size using design system standards
  - Mobile (<768px): Small size - `px-sm py-xs text-small` (40px height)
  - Desktop/Tablet (768-1439px): Medium size - `px-md py-sm text-base` (44px height)
  - Large Desktop (≥1440px): Large size - `px-lg py-md` with responsive text (48px height)
- **Hover Interaction**: Right arrow slides in on hover (when not in Safe Mode)
- **Dynamic Tooltip**: Shows contextual help text that changes based on state
- **Icon Sizing**: Responsive icon scaling
  - Mobile (<768px): 16px × 16px (h-4 w-4)
  - Desktop/Tablet (768-1439px): 20px × 20px (h-5 w-5)
  - Large Desktop (≥1440px): 24px × 24px (h-6 w-6)

### Core Functionality
- Fixed positioned at bottom-right (`fixed bottom-4 right-4 z-50`)
- Rhodochrosite rose color for immediate visibility
- Changes to chrysocolla green when Safe Mode is active
- Persists state in localStorage
- Keyboard shortcut: Ctrl/Cmd + Shift + S
- Screen reader announcements for state changes

## Header Structure

- Dr. G's Lab logomark (`dgl-logomark.svg`) wrapped in link to `/src/index.html`
- Logo sizing: `h-20 w-auto md:h-28`
- Navigation button with underline styling linking back to main
- Page title section in separate container with `max-w-xl`
- Responsive typography using mobile/tablet/desktop size classes

## Footer Structure

- Container with `max-w-4xl mx-auto mt-16 pt-8 border-t border-grey-200`
- Flexbox layout that stacks on mobile (`flex-col md:flex-row`)
- Collaboration statement with `text-small` styling
- Dr. G's Lab logomark with `h-6` height
- Responsive spacing between elements

## Page Structure Overview

### Base Structure
- `<body>` tag includes: `bg-selenite-white-50 min-h-screen p-8`
- Google Fonts import for Playfair Display and Montserrat
- Alpine.js CDN and button-components.js script imports
- Emergency Exit button with Alpine.js interactivity
- Header, breadcrumb, main content, and footer sections

### Main Content Structure
- `<main>` with `max-w-4xl mx-auto space-y-16`
- Three standard sections:
  1. **Overview Section** - Component introduction and purpose
  2. **Variants Section** - Component examples with code previews
  3. **Implementation Guidelines** - Trauma-informed principles, accessibility, and best practices

### Component Demo Pattern
- Each variant wrapped in `bg-selenite-white-100 rounded-lg p-8`
- Code examples in collapsible `<details>` elements
- Preview containers with `border border-grey-200 rounded-lg overflow-hidden bg-selenite-white-50 shadow-soft`

## Usage Steps

1. Copy the entire `page-structure.html` file as your starting point
2. Update the `<title>` tag with your component page name
3. Replace placeholder text:
   - `[Page Title]` and `[Page Description]` in the header
   - `[Back to main]` and `[Name of Page]` in the breadcrumb
   - Section headings and content placeholders
4. Add your component demos in the Variants section
5. Document trauma-informed decisions and accessibility in Guidelines section
6. Keep all structural classes and IDs for consistency

## Styling Notes

- Uses Tailwind CSS utility classes with custom trauma-informed extensions
- Responsive typography scales: `text-h1-mobile md:text-h1-tablet lg:text-h1-desktop`
- Consistent container backgrounds: `bg-selenite-white-100` with `rounded-lg p-8`
- Shadow system: `shadow-soft` for gentle depth
- All interactive elements have 300ms transitions
- Sections use semantic IDs (e.g., `id="overview-heading"` with `aria-labelledby`)

## Section-Based Layout Principles

### Structure Requirements
- Each major content area must be a `<section>` with:
  - Unique ID on the heading (e.g., `id="variants-heading"`)
  - `aria-labelledby` referencing that ID
  - H2 heading with responsive typography classes
  - Content wrapper with `bg-selenite-white-100 rounded-lg p-8`

### Standard Sections
1. **Overview Section**: Component system introduction
2. **Variants Section(s)**: One or more sections for component categories
3. **Implementation Guidelines**: Always last, contains three subsections:
   - Trauma-Informed Design Decisions
   - Accessibility Implementation
   - Usage Best Practices

### Spacing System
- Main container: `space-y-16` between sections
- Within sections: `space-y-8` for content blocks
- Component examples: `space-y-4` for tight grouping

## Safe Mode Implementation

### Visual Changes
- Simplified background color (`#fefcfa`)
- Disabled all animations and transitions
- Narrower content width (42rem max)
- Larger, centered typography
- Muted color palette

### Technical Implementation
- **Alpine.js Data Binding**: Uses `x-data`, `x-show`, `x-text` for reactive UI
- **JavaScript Functions**: Global functions for Safe Space management
  - `toggleSafeSpace()`: Main toggle function called by button
  - `activateSafeSpace()`: Activates Safe Mode
  - `deactivateSafeSpace()`: Deactivates Safe Mode
  - `updateButtonVisualState()`: Updates button colors
  - `announceStateChange()`: Creates screen reader announcements
- **State Management**: Uses `isActive` variable synced with localStorage
- **Visual State Changes**: Dynamic class updates for color transitions
- **Keyboard Shortcut**: Ctrl/Cmd + Shift + S for emergency activation

## Rationale

This template structure ensures:

- **Safety First**: Emergency exit always available and persistent
- **Consistency**: Uniform structure across all component documentation
- **Accessibility**: Semantic HTML, ARIA labels, and screen reader support
- **Trauma-Informed**: Predictable layouts, gentle transitions, clear exits
- **Maintainability**: Systematic patterns for easy updates
- **Brand Alignment**: Consistent use of Dr. G's Lab and Festa Design Studio branding
- **Progressive Enhancement**: Core content works without JavaScript

## Breadcrumb Navigation System (Required for Sublevel Pages)

All sublevel component pages **must** include breadcrumb navigation between the header and main content. This provides clear wayfinding and supports trauma-informed navigation principles.

### Current Implementation:

```html
<nav
  aria-label="Breadcrumb"
  class="mb-2xl inline-block bg-selenite-white-100 rounded-md shadow-soft p-2"
>
  <ol
    class="flex items-center space-x-2 text-sm font-montserrat text-grey-700"
  >
    <li>
      <a
        href="/src/components/atomic-structure.html"
        class="hover:underline text-azurite-blue-600"
        >[Back to main]</a
      >
    </li>
    <li aria-hidden="true">/</li>
    <li class="text-grey-500" aria-current="page">[Name of Page]</li>
  </ol>
</nav>
```

### Key Features:
- Wrapped in subtle container with `bg-selenite-white-100 rounded-md shadow-soft p-2`
- Uses `inline-block` to size to content
- Absolute path to atomic structure: `/src/components/atomic-structure.html`
- Current page marked with `aria-current="page"`
- Separator uses `aria-hidden="true"` to hide from screen readers
- Do **not** include on `atomic-structure.html` itself

## Code Preview Pattern

All component examples should include a collapsible code view:

```html
<details class="bg-grey-50 rounded p-4">
  <summary
    class="font-montserrat font-medium text-sm text-grey-800 cursor-pointer"
  >
    View Code
  </summary>
  <pre
    class="bg-grey-900 text-grey-100 p-4 rounded mt-2 text-xs overflow-x-auto"
  ><code>&lt;!-- Component code example --&gt;</code></pre>
</details>
```

## Emergency Exit Button Example

```html
<!-- Emergency Exit Button with Alpine.js -->
<div class="fixed bottom-4 right-4 z-50">
  <div x-data="{ hover: false }" class="relative">
    <button
      id="emergencySafeSpace"
      @mouseenter="hover = true"
      @mouseleave="hover = false"
      @focus="hover = true"
      @blur="hover = false"
      @click="toggleSafeSpace()"
      class="bg-rhodochrosite-rose hover:bg-rhodochrosite-rose-600 text-selenite-white-50 transition-all duration-300 flex items-center space-x-2 rounded-md shadow-soft focus:outline-none focus:ring-4 focus:ring-rhodochrosite-rose-200 active:bg-rhodochrosite-rose-700"
      :class="{
        'px-sm py-xs text-small min-h-[40px]': window.innerWidth < 768,
        'px-md py-sm text-base min-h-[44px]': window.innerWidth >= 768 && window.innerWidth < 1440,
        'px-lg py-md text-h4-mobile md:text-h4-tablet lg:text-h4-desktop min-h-[48px]': window.innerWidth >= 1440
      }"
      aria-label="Emergency Safe Space - Exit to immediate interface simplification when feeling overwhelmed"
    >
      <span x-text="isActive ? '✓ Safe Space Active' : 'Exit to Safe Space ✕'">Exit to Safe Space ✕</span>
      <!-- Right-side arrow that slides in on hover -->
      <svg
        x-show="hover && !isActive"
        x-transition:enter="transition ease-out duration-300"
        x-transition:enter-start="opacity-0 transform translate-x-1"
        x-transition:enter-end="opacity-100 transform translate-x-0"
        :class="{
          'h-4 w-4': window.innerWidth < 768,
          'h-5 w-5': window.innerWidth >= 768 && window.innerWidth < 1024,
          'h-6 w-6': window.innerWidth >= 1024 && window.innerWidth < 1440,
          'h-7 w-7': window.innerWidth >= 1440
        }"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
      </svg>
    </button>
    <!-- Tooltip -->
    <div
      x-show="hover"
      x-transition:enter="transition ease-out duration-300"
      x-transition:enter-start="opacity-0 transform -translate-y-2"
      x-transition:enter-end="opacity-100 transform translate-y-0"
      class="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-selenite-white-50 text-grey-800 text-caption px-sm py-xs rounded-md shadow-soft mb-2 whitespace-nowrap"
    >
      <span x-text="isActive ? 'Click to exit Safe Space' : 'Click to activate Safe Space immediately'">Click to activate Safe Space immediately</span>
    </div>
  </div>
</div>
```

## Important Implementation Notes

1. **Always include the Emergency Exit button with Alpine.js** - Core trauma-informed feature
2. **Include Alpine.js and button-components.js** - Required for interactivity
3. **Use absolute paths** for all internal links (e.g., `/src/components/...`)
4. **Maintain the three-section structure** (Overview, Variants, Guidelines) for consistency
5. **Include responsive typography classes** on all headings
6. **Test Safe Mode** to ensure content remains readable when simplified
7. **Verify keyboard navigation** works for all interactive elements
8. **Test responsive button sizing** across different screen sizes
9. **Ensure tooltip positioning** doesn't get cut off by viewport edges

---

For questions or updates to this template, see the main project README or contact the maintainers.