# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Build and Development
- **`npm run dev`** - Start development server with live CSS rebuild
  - Runs Tailwind CSS in watch mode
  - Starts live-server on port 3000
  - Opens /src/index.html automatically

- **`npm run build`** - Production build
  - Builds CSS from src/input.css to src/output.css
  - Uses Tailwind CSS to process utility classes

- **`npm run serve`** - Development server only
  - Runs live-server without CSS rebuild
  - Useful when focusing on HTML changes

### Testing and Linting
- No test framework is currently configured
- No linting tools are set up
- Consider implementing these for code quality

## Architecture Overview

### Project Structure
This is a **trauma-informed UI component library** built using:
- **Atomic Design methodology** - Components organized as atoms, molecules, organisms, pages, and templates
- **Static HTML/CSS** - No JavaScript framework, pure HTML with Tailwind CSS
- **Tailwind CSS** - Utility-first CSS with extensive customization for trauma-informed design

### Component Organization
```
src/components/
├── atoms/        # Basic building blocks (buttons, typography, form elements)
├── molecules/    # Simple combinations of atoms (planned)
├── organisms/    # Complex UI components (planned)
├── pages/        # Page-specific compositions (planned)
└── templates/    # Page layout structures
```

### Design System

#### Color Palette
The project uses a mineral-inspired color system:
- **Azurite Blue** (#284251) - Primary headers, navigation
- **Chrysocolla Green** (#264c52) - CTAs, success states
- **Sunstone Orange** (#ce7755) - Warnings, special actions
- **Rhodochrosite Rose** (#d4a18c) - Emergency exits, emphasis
- **Selenite White** (#f6f0e9) - Primary background

#### Typography
- **Playfair Display Black** - Headlines (serif)
- **Montserrat** - Body text and UI elements (sans-serif)
- Responsive type scale with mobile, tablet, and desktop sizes

#### Spacing System
Based on 8px grid: xs (4px), sm (8px), md (16px), lg (24px), xl (32px), 2xl (48px)

### Trauma-Informed Design Principles

1. **Safety & Predictability** - Consistent patterns, gentle transitions (300ms), calming colors
2. **User Control** - Content warnings, format alternatives, clear exit options
3. **Clear Communication** - Supportive microcopy, non-pressuring language
4. **Emotional Support** - Break reminders, grounding exercises (planned)
5. **Spaciousness** - Ample white space, rounded corners, visual breathing room

### Key Conventions

- **Mobile-first responsive design** - All components scale from 320px to desktop
- **Semantic HTML** with proper ARIA labels for accessibility
- **BEM-like class naming** using Tailwind utilities
- **Consistent hover states** with 300ms transitions
- **Touch-friendly targets** (minimum 44px on mobile)

### Current Implementation Status
- **Atoms**: Actively developed (buttons, typography, colors, forms, status indicators)
- **Molecules**: Structure exists, components marked "Coming Soon"
- **Organisms**: Structure exists, components marked "Coming Soon"
- **Templates**: Basic page structure template available

### Icon System
SVG icons organized by category in `/src/assets/icons/`:
- Accessibility, Content & Learning, Emotional Support, Forms, Navigation, Safety & Support, etc.
- Designed to be scalable (16px-64px) and trauma-appropriate

### Important Notes
- No external dependencies beyond Tailwind CSS
- All components are static HTML - no JavaScript interactivity yet
- Focus is on establishing design patterns and visual language
- Emergency Exit button is a core trauma-informed feature present on all pages