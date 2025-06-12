# Trauma-Informed UI Component Library - Atomic Design Structure

## Overview

This document provides a comprehensive guide to the trauma-informed UI component library built for Dr. G's Lab Trauma-informed certification courses LMS platform. The components follow atomic design methodology and incorporate trauma-informed design principles that prioritize user safety, empowerment, and predictable interactions throughout the learning experience.

## Table of Contents

1. [Folder Structure](#folder-structure)
2. [Atomic Design Overview](#atomic-design-overview)
3. [Course Components](#course-components)
4. [Blog Components](#blog-components)
5. [Services Components](#services-components)
6. [Projects Components](#projects-components)
7. [Toolkit Components](#toolkit-components)
8. [Integration Guide](#integration-guide)
9. [Trauma-Informed Design Principles](#trauma-informed-design-principles)

## Folder Structure

```
src/
├── index.html                       # Main UI system demo page
├── components/                      # Interface Design Structure demo page
│   ├── atoms/                       # Atoms 'Building Blocks' component Main UI system demo page
│   │   ├── buttons/
│   │   │   ├── emergency-exit.html
│   │   │   ├── primary-button.html
│   │   │   ├── secondary-button.html
│   │   │   └── tertiary-button.html
│   │   ├── form-elements/
│   │   │   ├── checkbox.html
│   │   │   ├── radio-button.html
│   │   │   ├── text-input.html
│   │   │   └── select.html
│   │   ├── typography/
│   │   │   ├── headings.html
│   │   │   ├── body-text.html
│   │   │   └── captions.html
│   │   ├── status-indicators/
│   │   │   ├── progress-bar.html
│   │   │   └── status-badge.html
│   │   └── media/
│   │       ├── image-container.html
│   │       └── icon.html
│   ├── molecules/                    # Molescules 'Building Blocks' component Main UI system demo page
│   │   ├── alerts/
│   │   │   ├── content-warning.html
│   │   │   └── supportive-message.html
│   │   ├── form-groups/
│   │   │   ├── input-with-label.html
│   │   │   └── checkbox-group.html
│   │   ├── media-controls/
│   │   │   ├── video-controls.html
│   │   │   └── content-format-selector.html
│   │   ├── navigation/
│   │   │   ├── lesson-navigation.html
│   │   │   └── module-link.html
│   │   ├── cards/
│   │   │   ├── card-header.html
│   │   │   ├── card-footer.html
│   │   │   └── tag-group.html
│   │   └── text-groups/
│   │       ├── title-subtitle.html
│   │       └── list-item.html
│   └── organisms/                      # Organisms 'Narrative sections' component Main UI system demo page
│       ├── course/
│       │   ├── core-course-card.html
│       │   ├── specialization-course-card.html
│       │   ├── module-card.html
│       │   └── progress-tracker.html
│       ├── content/
│       │   ├── video-player.html
│       │   └── lesson-content.html
│       ├── interaction/
│       │   ├── emotional-check-in.html
│       │   ├── grounding-exercise.html
│       │   └── quiz-question.html
│       ├── navigation/
│       │   ├── course-sidebar.html
│       │   └── course-header.html
│       ├── settings/
│       │   ├── content-filtering.html
│       │   └── learning-preferences.html
│       ├── blog/
│       │   └── blog-card.html
│       ├── services/
│       │   └── service-card.html
│       ├── projects/
│       │   └── project-card.html
│       └── toolkits/
│           └── toolkit-card.html
└── templates/                       # Templates component Main UI system demo page
    ├── course-learning.html         # Main learning interface template
    ├── progress-dashboard.html      # Progress tracking template
    ├── settings-page.html           # User preferences template
    ├── course-grid.html             # Course listing page template
    ├── blog-grid.html               # Blog listing page template
    ├── services-grid.html           # Services listing page template
    ├── projects-grid.html           # Projects listing page template
    ├── email-newsletter.html        # Email newsletter template with Mailchimp integration
    ├── course-registration.html     # Registration form for course enrollment
    └── auth/                        # Authentication templates
        ├── login.html               # Login page for returning students
        ├── password-reset.html      # Password reset request page
        ├── new-password.html        # New password creation page
        └── account-creation.html    # New account registration page
```

## Atomic Design Overview

The component library follows the atomic design methodology, breaking down interfaces into distinct levels:

1. **Atoms** - Basic building blocks (buttons, form elements, typography)
2. **Molecules** - Simple combinations of atoms (form groups, card headers, alerts)
3. **Organisms** - Complex UI components (cards, content sections, navigation)
4. **Templates** - Page layouts combining multiple organisms
5. **Pages** - Specific instances of templates with real content

Each component is designed with trauma-informed principles embedded at every level.

## Course Components

### Atomic Breakdown of Core Course Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-lg line-clamp-3`
- **Typography - Caption**
  - Classes: `font-montserrat font-medium text-grey-700 text-small mb-xs`
- **Status Badge**
  - Classes: `bg-azurite-blue-50 text-azurite-blue-600 px-sm py-xs rounded-md text-caption`
- **List Item with Icon**
  - Classes: `font-montserrat text-small text-grey-600 flex items-start`
  - Icon: `text-chrysocolla-green mr-xs mt-0.5`
- **Hover Indicator Line**
  - Classes: `w-full h-1 bg-azurite-blue-100 rounded-t-md group-hover:bg-azurite-blue-300 transition-all duration-300`
- **Button - Primary**
  - Classes: `inline-block bg-chrysocolla-green text-selenite-white-50 px-md py-sm rounded-md hover:bg-chrysocolla-green-600 transition-all duration-300 text-center w-full`
- **Horizontal Divider**
  - Classes: `border-t border-grey-200`

#### Molecules Used

- **Card Header with Badge**
  - Classes: `mb-sm`
  - Contains: Status badge
- **Title-Description Group**
  - Contains: Heading + Body Text
- **List Group**
  - Classes: `mb-lg`
  - Contains: Caption heading + multiple list items with icons
- **Card Footer with Button**
  - Classes: `mt-lg pt-md border-t border-grey-200`
  - Contains: Primary Button

#### Final Organism: Core Course Card

```html
<!-- Core Course Card Organism -->
<div
  class="bg-selenite-white-50 border border-grey-200 rounded-lg shadow-soft p-lg hover:shadow transition-all duration-300 group"
>
  <!-- Safe hover indicator - Atom -->
  <div
    class="w-full h-1 bg-azurite-blue-100 rounded-t-md group-hover:bg-azurite-blue-300 transition-all duration-300"
  ></div>

  <!-- Course level indicator - Atom (badge) -->
  <div class="mb-sm">
    <span
      class="bg-azurite-blue-50 text-azurite-blue-600 px-sm py-xs rounded-md text-caption"
      >Core Course</span
    >
  </div>

  <!-- Course title - Atom (heading) -->
  <h3
    class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
  >
    Introduction to Trauma-Informed Design
  </h3>

  <!-- Course description - Atom (body text) -->
  <p class="font-montserrat text-grey-800 text-body mb-lg line-clamp-3">
    This foundational course introduces trauma-informed design principles and
    their importance in creating safe, inclusive, and empowering user
    experiences.
  </p>

  <!-- Course modules preview - Molecule (list group) -->
  <div class="mb-lg">
    <p class="font-montserrat font-medium text-grey-700 text-small mb-xs">
      Course Modules:
    </p>
    <ul class="space-y-xs">
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Why Trauma-Informed Design Matters</span>
      </li>
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Principles of Trauma-Informed Care in Design</span>
      </li>
    </ul>
  </div>

  <!-- Action button - Molecule (card footer with button) -->
  <div class="mt-lg pt-md border-t border-grey-200">
    <a
      href="#"
      class="inline-block bg-chrysocolla-green text-selenite-white-50 px-md py-sm rounded-md hover:bg-chrysocolla-green-600 transition-all duration-DEFAULT text-center w-full"
    >
      Explore Course
    </a>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Gentle color transitions on hover provide predictability
- Clearly labeled content previews reduce anxiety about course content
- Ample spacing creates visual breathing room
- Consistent, rounded borders create a softer, less threatening appearance
- "Explore" language is invitational rather than demanding

### Atomic Breakdown of Specialization Course Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-md line-clamp-3`
- **Typography - Small Text**
  - Classes: `font-montserrat text-small text-azurite-blue-700`
- **Typography - Bold Text**
  - Classes: `font-medium`
- **Status Badge - Rose**
  - Classes: `bg-rhodochrosite-rose-50 text-rhodochrosite-rose px-sm py-xs rounded-md text-caption`
- **Hover Indicator Line**
  - Classes: `w-full h-1 bg-rhodochrosite-rose-100 rounded-t-md group-hover:bg-rhodochrosite-rose-300 transition-all duration-DEFAULT`
- **Button - Primary**
  - Classes: `inline-block bg-chrysocolla-green text-selenite-white-50 px-md py-sm rounded-md hover:bg-chrysocolla-green-600 transition-all duration-DEFAULT text-center w-full`
- **Horizontal Divider**
  - Classes: `border-t border-grey-200`

#### Molecules Used

- **Card Header with Colored Badge**
  - Classes: `mb-sm`
  - Contains: Rose-colored status badge
- **Title-Description Group**
  - Contains: Heading + Body Text
- **Prerequisites Notice**
  - Classes: `bg-azurite-blue-50 border border-azurite-blue-100 rounded-md p-sm mb-lg`
  - Contains: Small text with bold label
- **Card Footer with Button**
  - Classes: `mt-lg pt-md border-t border-grey-200`
  - Contains: Primary Button

#### Final Organism: Specialization Course Card

```html
<!-- Specialization Course Card Organism -->
<div
  class="bg-selenite-white-50 border border-grey-200 rounded-lg shadow-soft p-lg hover:shadow transition-all duration group"
>
  <!-- Safe hover indicator - Atom -->
  <div
    class="w-full h-1 bg-rhodochrosite-rose-100 rounded-t-md group-hover:bg-rhodochrosite-rose-300 transition-all duration-300"
  ></div>

  <!-- Course type indicator - Atom (badge) -->
  <div class="mb-sm">
    <span
      class="bg-rhodochrosite-rose-50 text-rhodochrosite-rose px-sm py-xs rounded-md text-caption"
      >UX Research Specialization</span
    >
  </div>

  <!-- Course title - Atom (heading) -->
  <h3
    class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
  >
    Trauma-Informed Interviewing & Observation
  </h3>

  <!-- Course description - Atom (body text) -->
  <p class="font-montserrat text-grey-800 text-body mb-md line-clamp-3">
    Learn techniques for conducting interviews and observations with
    trauma-affected populations in an ethical, compassionate manner.
  </p>

  <!-- Prerequisites notice - Molecule (alert) -->
  <div
    class="bg-azurite-blue-50 border border-azurite-blue-100 rounded-md p-sm mb-lg"
  >
    <p class="font-montserrat text-small text-azurite-blue-700">
      <span class="font-medium">Prerequisites:</span> Introduction to
      Trauma-Informed Design, Understanding Trauma and Its Effects
    </p>
  </div>

  <!-- Action button - Molecule (card footer with button) -->
  <div class="mt-lg pt-md border-t border-grey-200">
    <a
      href="#"
      class="inline-block bg-chrysocolla-green text-selenite-white-50 px-md py-sm rounded-md hover:bg-chrysocolla-green-600 transition-all duration-300 text-center w-full"
    >
      View Specialization
    </a>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Different color coding clearly distinguishes specialization courses
- Prerequisites are clearly stated to avoid surprises or uncertainty
- Consistent structural patterns create predictability
- Simple, clean design avoids overwhelming users

### Atomic Breakdown of Module Component

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop ml-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-lg`
- **Typography - Small Heading**
  - Classes: `font-montserrat font-medium text-grey-700 mb-xs`
- **Typography - List Text**
  - Classes: `font-montserrat text-small text-grey-600`
- **Numbered Circle**
  - Classes: `bg-chrysocolla-green text-selenite-white-50 h-8 w-8 flex items-center justify-center rounded-full font-montserrat font-medium`
- **List Item Icon**
  - Classes: `text-chrysocolla-green mr-xs mt-0.5`
- **Status Icon Container**
  - Classes: `bg-azurite-blue-300 text-selenite-white-50 h-6 w-6 flex items-center justify-center rounded-full`
- **Status Text**
  - Classes: `font-montserrat text-small font-medium text-azurite-blue-600 ml-xs`
- **Link Text**
  - Classes: `font-montserrat text-small text-chrysocolla-green hover:text-chrysocolla-green-600 transition-all duration-DEFAULT underline`
- **Horizontal Divider**
  - Classes: `border-t border-grey-200`

#### Molecules Used

- **Module Header with Number**
  - Classes: `flex items-center mb-md`
  - Contains: Numbered circle + heading
- **Content List Group**
  - Classes: `mb-lg`
  - Contains: Small heading + list items with icons
- **Status Indicator with Icon**
  - Classes: `flex items-center`
  - Contains: Status icon + status text
- **Navigation Link**
  - Contains: Link text with hover state

#### Final Organism: Module Component

```html
<!-- Module Component Organism -->
<div
  class="bg-gradient-to-r from-selenite-white-50 to-selenite-white-100 border border-grey-200 rounded-lg shadow-soft p-lg mb-lg"
>
  <!-- Module number and title - Molecule (header with icon) -->
  <div class="flex items-center mb-md">
    <div
      class="bg-chrysocolla-green text-selenite-white-50 h-8 w-8 flex items-center justify-center rounded-full font-montserrat font-medium"
    >
      1
    </div>
    <h3
      class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop ml-sm"
    >
      What is Trauma?
    </h3>
  </div>

  <!-- Module description - Atom (body text) -->
  <p class="font-montserrat text-grey-800 text-body mb-lg">
    This module explores definitions and types of trauma, prevalence in
    different populations, and addresses common myths and misconceptions.
  </p>

  <!-- Module content list - Molecule (list group) -->
  <div class="mb-lg">
    <p class="font-montserrat font-medium text-grey-700 mb-xs">
      Module includes:
    </p>
    <ul class="space-y-xs">
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Video lesson (15 min)</span>
      </li>
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Interactive exercise</span>
      </li>
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Reflection questions</span>
      </li>
      <li class="font-montserrat text-small text-grey-600 flex items-start">
        <span class="text-chrysocolla-green mr-xs mt-0.5">•</span>
        <span>Additional resources</span>
      </li>
    </ul>
  </div>

  <!-- Module status - Molecule (status indicator with navigation) -->
  <div
    class="mt-lg pt-md border-t border-grey-200 flex justify-between items-center"
  >
    <!-- In Progress State -->
    <div class="flex items-center">
      <div
        class="bg-azurite-blue-300 text-selenite-white-50 h-6 w-6 flex items-center justify-center rounded-full"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M10 3a7 7 0 100 14 7 7 0 000-14zm-1 11a1 1 0 11-2 0 1 1 0 012 0zm0-8a1 1 0 00-1 1v4a1 1 0 102 0V7a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
      <span
        class="font-montserrat text-small font-medium text-azurite-blue-600 ml-xs"
        >In Progress</span
      >
    </div>

    <a
      href="#"
      class="font-montserrat text-small text-chrysocolla-green-DEFAULT hover:text-chrysocolla-green-600 transition-all duration-DEFAULT underline"
    >
      Continue Learning
    </a>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Clear module numbering provides predictability and orientation
- Content preview reduces uncertainty about what to expect
- Non-pressuring progress indicators ("In Progress" vs. strict completion percentages)
- Gentle gradient background creates visual interest without overwhelming
- "Continue Learning" language is supportive rather than demanding

### Atomic Breakdown of Progress Tracker Component

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-montserrat font-medium text-azurite-blue-900`
- **Typography - Module Title**
  - Classes: `font-montserrat font-medium text-grey-800`
- **Typography - Caption**
  - Classes: `font-montserrat text-caption text-grey-600 mt-xs`
- **Typography - Small Text**
  - Classes: `font-montserrat text-small text-grey-800`
- **Typography - Bold Text**
  - Classes: `font-medium`
- **Progress Bar - Container**
  - Classes: `h-2 bg-grey-200 rounded-full overflow-hidden`
- **Progress Bar - Filled**
  - Classes: `h-full bg-chrysocolla-green rounded-full`
- **Status Badge - Complete**
  - Classes: `bg-chrysocolla-green-50 text-chrysocolla-green px-xs py-0.5 rounded text-caption`
- **Status Badge - In Progress**
  - Classes: `bg-azurite-blue-50 text-azurite-blue-600 px-xs py-0.5 rounded text-caption`
- **Status Badge - Not Started**
  - Classes: `bg-grey-100 text-grey-600 px-xs py-0.5 rounded text-caption`
- **Link Text**
  - Classes: `font-montserrat text-caption text-azurite-blue-600 hover:text-azurite-blue-700`
- **Horizontal Divider**
  - Classes: `border-t border-grey-200`

#### Molecules Used

- **Header with Percentage Badge**
  - Classes: `flex justify-between items-center mb-md`
  - Contains: Heading + percentage badge
- **Overall Progress Bar with Caption**
  - Classes: `mb-lg`
  - Contains: Progress bar + caption text
- **Module Progress Card - Complete**
  - Classes: `bg-selenite-white-100 border border-grey-200 rounded-md p-md`
  - Contains: Title + complete badge + 100% progress bar
- **Module Progress Card - In Progress**
  - Classes: `bg-selenite-white-100 border border-grey-200 rounded-md p-md`
  - Contains: Title + in progress badge + partial progress bar + status text + link
- **Module Progress Card - Not Started**
  - Classes: `bg-selenite-white-100 border border-grey-200 rounded-md p-md`
  - Contains: Title + not started badge + empty progress bar
- **Encouraging Message Panel**
  - Classes: `bg-chrysocolla-green-50 rounded-md p-md`
  - Contains: Small text with bold emphasis

#### Final Organism: Progress Tracker Component

```html
<!-- Progress Tracker Component Organism -->
<div class="bg-selenite-white-50 border border-grey-200 rounded-lg p-lg mb-lg">
  <div class="flex justify-between items-center mb-md">
    <h3 class="font-montserrat font-medium text-azurite-blue-900">
      Your Course Progress
    </h3>
    <span
      class="bg-chrysocolla-green-50 text-chrysocolla-green px-sm py-xs rounded-md text-caption font-medium"
    >
      42% Complete
    </span>
  </div>

  <!-- Overall Progress Bar - Molecule -->
  <div class="mb-lg">
    <div class="h-2 bg-grey-200 rounded-full overflow-hidden">
      <div
        class="h-full bg-chrysocolla-green rounded-full"
        style="width: 42%"
      ></div>
    </div>
    <p class="font-montserrat text-caption text-grey-600 mt-xs">
      3 of 7 modules completed - You're making steady progress!
    </p>
  </div>

  <!-- Module Progress Cards - Collection of Molecules -->
  <div class="space-y-md">
    <!-- Module 1 - Completed - Molecule -->
    <div class="bg-selenite-white-100 border border-grey-200 rounded-md p-md">
      <div class="flex justify-between items-center mb-xs">
        <h4 class="font-montserrat font-medium text-grey-800">
          Module 1: Understanding Empathy
        </h4>
        <span
          class="bg-chrysocolla-green-50 text-chrysocolla-green px-xs py-0.5 rounded text-caption"
        >
          Completed
        </span>
      </div>
      <div class="h-1 bg-grey-200 rounded-full overflow-hidden">
        <div
          class="h-full bg-chrysocolla-green rounded-full"
          style="width: 100%"
        ></div>
      </div>
    </div>

    <!-- Module 2 - In Progress - Molecule -->
    <div class="bg-selenite-white-100 border border-grey-200 rounded-md p-md">
      <div class="flex justify-between items-center mb-xs">
        <h4 class="font-montserrat font-medium text-grey-800">
          Module 2: The Science of Empathy
        </h4>
        <span
          class="bg-azurite-blue-50 text-azurite-blue-600 px-xs py-0.5 rounded text-caption"
        >
          In Progress
        </span>
      </div>
      <div class="h-1 bg-grey-200 rounded-full overflow-hidden">
        <div
          class="h-full bg-azurite-blue-600 rounded-full"
          style="width: 60%"
        ></div>
      </div>
      <div class="flex justify-between items-center mt-xs">
        <span class="font-montserrat text-caption text-grey-600"
          >3 of 5 lessons completed</span
        >
        <a
          href="#"
          class="font-montserrat text-caption text-azurite-blue-600 hover:text-azurite-blue-700"
        >
          Continue
        </a>
      </div>
    </div>

    <!-- Module 3 - Not Started - Molecule -->
    <div class="bg-selenite-white-100 border border-grey-200 rounded-md p-md">
      <div class="flex justify-between items-center mb-xs">
        <h4 class="font-montserrat font-medium text-grey-800">
          Module 3: Designing with Empathy
        </h4>
        <span
          class="bg-grey-100 text-grey-600 px-xs py-0.5 rounded text-caption"
        >
          Not Started
        </span>
      </div>
      <div class="h-1 bg-grey-200 rounded-full overflow-hidden">
        <div class="h-full bg-grey-400 rounded-full" style="width: 0%"></div>
      </div>
    </div>
  </div>

  <!-- Encouraging Message - Molecule -->
  <div class="mt-lg pt-lg border-t border-grey-200">
    <div class="bg-chrysocolla-green-50 rounded-md p-md">
      <p class="font-montserrat text-small text-grey-800">
        <span class="font-medium">Friendly reminder:</span> Learning at your own
        pace is important. There's no rush to complete the course, and you can
        take breaks whenever needed.
      </p>
    </div>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Progress tracking without pressure or judgment
- Supportive language that emphasizes self-paced learning
- Clear visual status indicators that use color meaningfully
- Encouraging messages that validate taking breaks

## Blog Components

### Atomic Breakdown of Blog Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-md line-clamp-3`
- **Typography - Small Text**
  - Classes: `font-montserrat text-small text-grey-600 ml-sm`
- **Typography - Caption Text**
  - Classes: `font-montserrat text-caption text-grey-500`
- **Image Container**
  - Classes: `w-full h-full object-cover transform group-hover:scale-105 transition-all duration-300`
- **Category Badge**
  - Classes: `bg-azurite-blue-50 text-azurite-blue-600 px-sm py-xs rounded-md text-caption`
- **Content Warning Overlay**
  - Classes: `absolute bottom-0 left-0 right-0 bg-rhodochrosite-rose-50 bg-opacity-90 px-sm py-xs`
  - Contains: Caption text in rhodochrosite color
- **Avatar Image**
  - Classes: `h-8 w-8 rounded-full object-cover`
- **Horizontal Divider**
  - Classes: `border-t border-grey-200`

#### Molecules Used

- **Image Container with Overlay**
  - Classes: `relative aspect-ratio-16/9 overflow-hidden`
  - Contains: Image + optional content warning overlay
- **Card Header with Category Badge**
  - Classes: `mb-sm`
  - Contains: Category badge
- **Title-Excerpt Group**
  - Contains: Heading + Body Text excerpt with line clamp
- **Author Metadata Group**
  - Classes: `flex items-center justify-between mt-md pt-md border-t border-grey-200`
  - Contains: Author avatar + name + date

#### Final Organism: Blog Card Component

```html
<!-- Blog Card Component Organism -->
<div
  class="bg-selenite-white-50 border border-grey-200 rounded-lg shadow-soft overflow-hidden hover:shadow transition-all duration-300 group"
>
  <!-- Blog image with gentle transition - Molecule -->
  <div class="relative aspect-ratio-16/9 overflow-hidden">
    <img
      src="blog-image.jpg"
      alt="Trauma-informed design principles"
      class="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-DEFAULT"
    />
    <!-- Optional content warning overlay for sensitive topics - Atom -->
    <div
      class="absolute bottom-0 left-0 right-0 bg-rhodochrosite-rose-50 bg-opacity-90 px-sm py-xs"
    >
      <p class="font-montserrat text-caption text-rhodochrosite-rose">
        Contains discussion of trauma responses
      </p>
    </div>
  </div>

  <!-- Blog content - Collection of molecules -->
  <div class="p-lg">
    <!-- Blog category - Atom -->
    <div class="mb-sm">
      <span
        class="bg-azurite-blue-50 text-azurite-blue-600 px-sm py-xs rounded-md text-caption"
      >
        Research & Insights
      </span>
    </div>

    <!-- Blog title - Atom -->
    <h3
      class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
    >
      Building Trust Through Transparent Design
    </h3>

    <!-- Blog excerpt - Atom -->
    <p class="font-montserrat text-grey-800 text-body mb-md line-clamp-3">
      Explore how transparency in design processes can help create more
      trustworthy digital experiences for trauma-affected users.
    </p>

    <!-- Blog metadata - Molecule -->
    <div
      class="flex items-center justify-between mt-md pt-md border-t border-grey-200"
    >
      <div class="flex items-center">
        <img
          src="author-avatar.jpg"
          alt="Author name"
          class="h-8 w-8 rounded-full object-cover"
        />
        <span class="font-montserrat text-small text-grey-600 ml-sm">
          Dr. Sarah Johnson
        </span>
      </div>
      <span class="font-montserrat text-caption text-grey-500">
        May 2, 2025
      </span>
    </div>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Content warning overlay for potentially triggering content
- Gentle image zoom on hover (subtle, not jarring)
- Clear visual hierarchy and consistent spacing
- Author information creates a sense of human connection
- Content categorization helps users choose what to engage with

## Services Components

### Atomic Breakdown of Services Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-chrysocolla-green text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-md`
- **Typography - List Text**
  - Classes: `font-montserrat text-small text-grey-700`
- **Icon Container**
  - Classes: `bg-chrysocolla-green-50 h-16 w-16 rounded-full flex items-center justify-center mb-md`
- **Icon**
  - Classes: `h-8 w-8 text-chrysocolla-green`
- **List Item Check Mark**
  - Classes: `text-chrysocolla-green-DEFAULT mr-xs mt-0.5`
- **Button - Secondary**
  - Classes: `inline-block border-2 border-chrysocolla-green text-chrysocolla-green-DEFAULT px-md py-sm rounded-md hover:bg-chrysocolla-green-50 transition-all duration-300 text-center w-full`
- **Gradient Background**
  - Classes: `bg-gradient-to-r from-selenite-white-50 to-selenite-white-100`

#### Molecules Used

- **Icon Container with Icon**
  - Classes: `bg-chrysocolla-green-50 h-16 w-16 rounded-full flex items-center justify-center mb-md`
  - Contains: Icon in matching color
- **Title-Description Group**
  - Contains: Heading + Body Text
- **Feature List Group**
  - Classes: `space-y-xs mb-lg`
  - Contains: Multiple list items with check marks
- **Card Footer with Button**
  - Contains: Secondary button styled for services

#### Final Organism: Services Card Component

```html
<!-- Services Card Component Organism -->
<div
  class="bg-gradient-to-r from-selenite-white-50 to-selenite-white-100 border border-grey-200 rounded-lg shadow-soft p-lg hover:shadow transition-all duration-300"
>
  <!-- Service icon - Molecule -->
  <div
    class="bg-chrysocolla-green-50 h-16 w-16 rounded-full flex items-center justify-center mb-md"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-8 w-8 text-chrysocolla-green"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    </svg>
  </div>

  <!-- Service title - Atom -->
  <h3
    class="font-playfair font-bold text-chrysocolla-green text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
  >
    Trauma-Informed UX Audit
  </h3>

  <!-- Service description - Atom -->
  <p class="font-montserrat text-grey-800 text-body mb-md">
    A comprehensive evaluation of your digital product through a trauma-informed
    lens, identifying potential triggers and opportunities to enhance safety and
    user control.
  </p>

  <!-- Service features - Molecule (list group) -->
  <ul class="space-y-xs mb-lg">
    <li class="font-montserrat text-small text-grey-700 flex items-start">
      <span class="text-chrysocolla-green mr-xs mt-0.5">✓</span>
      <span>Expert evaluation by certified professionals</span>
    </li>
    <li class="font-montserrat text-small text-grey-700 flex items-start">
      <span class="text-chrysocolla-green mr-xs mt-0.5">✓</span>
      <span>Detailed report with actionable recommendations</span>
    </li>
    <li class="font-montserrat text-small text-grey-700 flex items-start">
      <span class="text-chrysocolla-green mr-xs mt-0.5">✓</span>
      <span>Prioritized improvement roadmap</span>
    </li>
  </ul>

  <!-- Service CTA - Atom -->
  <a
    href="#"
    class="inline-block border-2 border-chrysocolla-green text-chrysocolla-green px-md py-sm rounded-md hover:bg-chrysocolla-green-50 transition-all duration-DEFAULT text-center w-full"
  >
    Learn More
  </a>
</div>
```

**Trauma-Informed Design Considerations:**

- Clear, direct language about what the service provides
- Transparent listing of what's included (no surprises)
- Soft gradient background creates visual interest without overwhelming
- Secondary button style is less demanding than primary buttons
- "Learn More" language invites further exploration without pressure

## Projects Components

### Atomic Breakdown of Projects Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-md`
- **Typography - Link Text**
  - Classes: `font-montserrat text-small text-chrysocolla-green hover:text-chrysocolla-green-600 transition-all duration-300`
- **Image**
  - Classes: `w-full h-full object-cover transform group-hover:scale-105 transition-all duration-300`
- **Category Badge**
  - Classes: `bg-rhodochrosite-rose-50 text-rhodochrosite-rose px-sm py-xs rounded-md text-caption`
- **Tag Pills**
  - Classes: `bg-azurite-blue-50 text-azurite-blue-600 px-xs py-xs rounded text-caption`
- **Arrow Icon**
  - Classes: `h-4 w-4 ml-xs`

#### Molecules Used

- **Image Container with Hover Effect**
  - Classes: `relative aspect-ratio-16/9 overflow-hidden`
  - Contains: Image with scale animation
- **Category Badge Container**
  - Classes: `mb-sm`
  - Contains: Category badge
- **Title-Description Group**
  - Contains: Heading + Body Text
- **Tag Group**
  - Classes: `flex flex-wrap gap-xs mb-lg`
  - Contains: Multiple tag pills
- **Action Link with Icon**
  - Classes: `flex items-center`
  - Contains: Link text + arrow icon

#### Final Organism: Projects Card Component

```html
<!-- Projects Card Component Organism -->
<div
  class="bg-selenite-white-50 border border-grey-200 rounded-lg shadow-soft overflow-hidden hover:shadow transition-all duration-DEFAULT group"
>
  <!-- Project image with gentle transition - Molecule -->
  <div class="relative aspect-ratio-16/9 overflow-hidden">
    <img
      src="project-image.jpg"
      alt="Healthcare app redesign"
      class="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-300"
    />
  </div>

  <!-- Project content - Collection of molecules -->
  <div class="p-lg">
    <!-- Project category - Atom -->
    <div class="mb-sm">
      <span
        class="bg-rhodochrosite-rose-50 text-rhodochrosite-rose px-sm py-xs rounded-md text-caption"
      >
        Case Study
      </span>
    </div>

    <!-- Project title - Atom -->
    <h3
      class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
    >
      Redesigning Mental Health Support App
    </h3>

    <!-- Project summary - Atom -->
    <p class="font-montserrat text-grey-800 text-body mb-md">
      How we applied trauma-informed design principles to create a more
      supportive and empowering mental health application.
    </p>

    <!-- Project tags - Molecule -->
    <div class="flex flex-wrap gap-xs mb-lg">
      <span
        class="bg-azurite-blue-50 text-azurite-blue-600 px-xs py-xs rounded text-caption"
        >Healthcare</span
      >
      <span
        class="bg-azurite-blue-50 text-azurite-blue-600 px-xs py-xs rounded text-caption"
        >Mental Health</span
      >
      <span
        class="bg-azurite-blue-50 text-azurite-blue-600 px-xs py-xs rounded text-caption"
        >Mobile App</span
      >
    </div>

    <!-- Project link - Molecule -->
    <a
      href="#"
      class="font-montserrat text-small text-chrysocolla-green hover:text-chrysocolla-green-600 transition-all duration-300 flex items-center"
    >
      View Case Study
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4 ml-xs"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
          clip-rule="evenodd"
        />
      </svg>
    </a>
  </div>
</div>
```

**Trauma-Informed Design Considerations:**

- Gentle image hover animation provides subtle but noticeable feedback
- Clear categorization through badges and tags helps users make informed choices
- Consistent card structure with other components creates predictability
- Ample spacing prevents visual overwhelm
- Link includes an icon that intuitively suggests forward movement

## Toolkit Components

### Atomic Breakdown of Toolkit Card

#### Atoms Used

- **Typography - Heading**
  - Classes: `font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm`
- **Typography - Body Text**
  - Classes: `font-montserrat text-grey-800 text-body mb-md`
- **Typography - Small Heading**
  - Classes: `font-montserrat font-medium text-grey-700 mb-xs`
- **Typography - List Text**
  - Classes: `font-montserrat text-small text-grey-700`
- **Icon Container**
  - Classes: `bg-azurite-blue-50 h-16 w-16 rounded-full flex items-center justify-center mb-md`
- **Icon**
  - Classes: `h-8 w-8 text-azurite-blue-600`
- **List Item Bullet**
  - Classes: `text-azurite-blue-600 mr-xs mt-0.5`
- **Button - Primary with Icon**
  - Classes: `inline-block bg-azurite-blue-600 text-selenite-white-50 px-md py-sm rounded-md hover:bg-azurite-blue-700 transition-all duration-300 text-center w-full flex items-center justify-center`
- **Button Icon**
  - Classes: `h-4 w-4 mr-sm`
- **Container Background**
  - Classes: `bg-selenite-white-100 rounded-md p-md mb-lg`

#### Molecules Used

- **Icon Container with Icon**
  - Classes: `bg-azurite-blue-50 h-16 w-16 rounded-full flex items-center justify-center mb-md`
  - Contains: Icon in matching color
- **Title-Description Group**
  - Contains: Heading + Body Text
- **Content List in Container**
  - Classes: `bg-selenite-white-100 rounded-md p-md mb-lg`
  - Contains: Small heading + list items with bullets
- **Download Button with Icon**
  - Classes: `flex items-center justify-center`
  - Contains: Button text + download icon

#### Final Organism: Toolkit Card Component

```html
<!-- Toolkit Card Component Organism -->
<div
  class="bg-selenite-white-50 border border-grey-200 rounded-lg shadow-soft p-lg hover:shadow transition-all duration-300"
>
  <!-- Toolkit icon - Molecule -->
  <div
    class="bg-azurite-blue-50 h-16 w-16 rounded-full flex items-center justify-center mb-md"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-8 w-8 text-azurite-blue-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    </svg>
  </div>

  <!-- Toolkit title - Atom -->
  <h3
    class="font-playfair font-bold text-azurite-blue-900 text-h3-mobile md:text-h3-tablet lg:text-h3-desktop mb-sm"
  >
    Trauma-Informed Interview Guide
  </h3>

  <!-- Toolkit description - Atom -->
  <p class="font-montserrat text-grey-800 text-body mb-md">
    A comprehensive toolkit for conducting research interviews in a
    trauma-informed way, with templates, scripts, and ethical guidelines.
  </p>

  <!-- Toolkit contents - Molecule -->
  <div class="bg-selenite-white-100 rounded-md p-md mb-lg">
    <p class="font-montserrat font-medium text-grey-700 mb-xs">
      Toolkit includes:
    </p>
    <ul class="space-y-xs">
      <li class="font-montserrat text-small text-grey-700 flex items-start">
        <span class="text-azurite-blue-600 mr-xs mt-0.5">•</span>
        <span>Interview protocol template (PDF)</span>
      </li>
      <li class="font-montserrat text-small text-grey-700 flex items-start">
        <span class="text-azurite-blue-600 mr-xs mt-0.5">•</span>
        <span>Consent form examples (DOCX)</span>
      </li>
      <li class="font-montserrat text-small text-grey-700 flex items-start">
        <span class="text-azurite-blue-600 mr-xs mt-0.5">•</span>
        <span>Distress protocol guide (PDF)</span>
      </li>
      <li class="font-montserrat text-small text-grey-700 flex items-start">
        <span class="text-azurite-blue-600 mr-xs mt-0.5">•</span>
        <span>Sample scripts for sensitive topics (PDF)</span>
      </li>
    </ul>
  </div>

  <!-- Download button - Molecule -->
  <a
    href="#"
    class="inline-block bg-azurite-blue-600 text-selenite-white-50 px-md py-sm rounded-md hover:bg-azurite-blue-700 transition-all duration-300 text-center w-full flex items-center justify-center"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-4 w-4 mr-sm"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
        clip-rule="evenodd"
      />
    </svg>
    Download Toolkit
  </a>
</div>
```

**Trauma-Informed Design Considerations:**

- Clear listing of included resources eliminates uncertainty
- File formats are specified to set expectations
- Download button includes an icon that reinforces the action
- Ample spacing and organization creates visual clarity
- Consistent structure with other cards creates a sense of predictability

## Integration Guide

To integrate these components with your existing system:

1. **Copy the folder structure** to your project directory
2. **Link your Tailwind CSS** to the components - ensure your Tailwind config includes the custom settings for Dr. G's Lab color system and typography
3. **Include components** as needed in your views

The HTML files follow a modular structure that allows you to:

- Include individual components via partials/includes
- Reference them as examples when building similar interfaces
- Copy specific code snippets directly into your templates

## Trauma-Informed Design Principles

These components incorporate several trauma-informed design principles:

### 1. Safety & Predictability

- Consistent layouts and visual patterns
- Clear visual hierarchy
- Gentle transitions (300ms default duration)
- Calming color palette with selenite-white backgrounds

### 2. User Control & Choice

- Content warnings with multiple options
- Format alternatives for different sensory preferences
- Explicit opt-in for potentially challenging content
- Skip/exit options always available

### 3. Clear Communication

- Supportive, non-judgmental microcopy
- Explicit labeling of optional elements
- Progress indicators with non-pressuring language
- Consistent visual feedback for interactions

### 4. Emotional Support

- Emotional check-in components
- Grounding exercises for regulation
- Break reminders to prevent overwhelm
- Support resources readily accessible

### 5. Spaciousness & Calmness

- Ample white space for visual breathing room
- Gentle visual elements that avoid overwhelm
- Rounded corners for softer appearance
- Neutral backgrounds with carefully applied accent colors

By implementing these trauma-informed UI components, your platform will create a safe and supportive learning environment that accommodates diverse needs while effectively delivering educational content.

### Emergency Exit Button Responsive Behavior

The emergency exit button adapts its size and appearance based on viewport width to maintain optimal accessibility while being space-efficient:

#### Mobile (< 768px)

- Small (sm) size variant
- Compact 40x40px touchpoint
- Icon-only on smallest screens with text label hidden
- Text remains accessible via aria-label
- Maintains high visibility with rhodochrosite-rose color

#### Tablet (768px - 1023px)

- Medium (md) size variant
- Standard 44x44px touchpoint
- Full text label visible
- Balanced size for touch interactions
- Optimal placement in top-right corner

#### Desktop (≥ 1024px)

- Large (lg) size variant
- Enhanced 48x48px touchpoint
- Full text label with larger font size
- Increased visibility for quick recognition
- Maintains consistent placement

This responsive approach ensures the emergency exit button remains:

- Always accessible and visible
- Space-efficient on mobile devices
- Touch-friendly across all devices
- Clearly recognizable at all sizes
- Consistent with trauma-informed principles

Implementation example:

```html
<button
  class="bg-rhodochrosite-rose hover:bg-rhodochrosite-rose-600 text-selenite-white-50 transition-all duration-300 flex items-center space-x-2 rounded-md shadow-soft"
  :class="{
    'px-sm py-xs text-small': window.innerWidth < 768,
    'px-md py-sm': window.innerWidth >= 768 && window.innerWidth < 1024,
    'px-lg py-md text-lg': window.innerWidth >= 1024
  }"
>
  <!-- Button content -->
</button>
```
