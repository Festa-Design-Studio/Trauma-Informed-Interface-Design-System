# Secondary Button System Documentation

## Overview

The Secondary Button provides alternative or supplementary actions in the trauma-informed UI design system. It's designed with reduced visual weight to create a non-pressuring experience while maintaining clear accessibility and interaction patterns.

## Design Philosophy

- **Alternative Actions**: Provides options without pressure
- **Reduced Visual Weight**: Less prominent than primary actions
- **Non-Pressuring Experience**: Gentle styling reduces decision anxiety
- **Predictable Interaction**: Consistent patterns with primary buttons

## Visual Design

### Color System

- **Border Color**: `chrysocolla-green` - Calming, encouraging green
- **Text Color**: `chrysocolla-green` - Matches border for consistency
- **Hover Background**: `chrysocolla-green-50` - Subtle background on hover
- **Active/Clicked State**: `chrysocolla-green-100` - Slightly darker background for click feedback
- **Background**: Transparent by default
- **Tooltip**: `selenite-white-50` background with `grey-800` text

### Visual Characteristics

- **Style**: Outline/border style with transparent background
- **Border**: 2px solid border for clear definition
- **Border Radius**: Rounded corners (`rounded-md`)
- **Typography**: Responsive text sizing
- **Elevation**: No shadow by default (minimal presence)

## Alpine.js Interactivity System

### 1. Hover State Management

```javascript
// Alpine.js data component for hover state
x-data="{ hover: false, focused: false }"
```

**Purpose**: Tracks hover and focus states for enhanced user feedback and tooltip display.

**Implementation**:

- Uses reactive `hover` and `focused` boolean variables
- Differentiates between mouse and keyboard interactions
- Controls tooltip visibility and background color changes

### 2. Event Listeners

```html
@mouseenter="hover = true" @mouseleave="hover = false" @focus="focused = true"
@blur="focused = false" @click="secondaryAction()"
```

**Event Types**:

- **`mouseenter`**: Triggered when mouse enters button area
- **`mouseleave`**: Triggered when mouse exits button area
- **`focus`**: Triggered when button receives keyboard focus
- **`blur`**: Triggered when button loses keyboard focus
- **`click`**: Triggers the secondary action function

**Accessibility Considerations**:

- Separate tracking of hover vs focus states
- Ensures appropriate visual feedback for each interaction type
- Maintains consistent behavior across input methods

### 3. Enhanced Tooltip System

```html
<div
  x-show="hover || focused"
  x-transition:enter="transition ease-out duration-300"
  x-transition:enter-start="opacity-0 transform -translate-y-2"
  x-transition:enter-end="opacity-100 transform translate-y-0"
  class="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-selenite-white-50 text-grey-800 text-caption px-sm py-xs rounded-md shadow-soft mb-2 whitespace-nowrap"
>
  <span x-text="tooltip"></span>
</div>
```

**Features**:

- **Conditional Display**: Shows on both hover and focus states
- **Smooth Animation**: 300ms ease-out transition
- **Entrance Effect**: Fades in while moving upward (`-translate-y-2`)
- **Dynamic Content**: Uses `x-text="tooltip"` for flexible messaging
- **Positioning**: Centered above button with proper spacing

**Animation Breakdown**:

- **Enter Start**: `opacity-0 transform -translate-y-2` (invisible, 2px down)
- **Enter End**: `opacity-100 transform translate-y-0` (visible, normal position)
- **Duration**: 300ms for gentle, non-startling effect

### 4. Right-Side Hover Arrow

```html
<svg
  x-show="hover"
  x-transition:enter="transition ease-out duration"
  x-transition:enter-start="opacity-0 transform translate-x-1"
  x-transition:enter-end="opacity-100 transform translate-x-0"
  xmlns="http://www.w3.org/2000/svg"
  :class="{
    'h-4 w-4': size === 'sm',
    'h-5 w-5': size === 'md',
    'h-6 w-6': size === 'lg',
    'h-7 w-7': size === 'xl',
    'h-6 w-6': size === 'full'
  }"
  viewBox="0 0 20 20"
  fill="currentColor"
>
  <path
    fill-rule="evenodd"
    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
    clip-rule="evenodd"
  />
</svg>
```

**Features**:

- **Conditional Display**: `x-show="hover"` reveals arrow only on hover state
- **Subtle Animation**: Gentle slide-in reinforcing the secondary nature
- **Entrance Effect**: `translate-x-1` to `translate-x-0` (slides from right to center)
- **Size Responsive**: Arrow scales appropriately with button size
- **Visual Consistency**: Same arrow as primary but with more subdued presentation
- **Outline Integration**: Arrow inherits border color, maintaining outline aesthetic

**Animation Breakdown**:

- **Enter Start**: `opacity-0 transform translate-x-1` (invisible, 4px to the right)
- **Enter End**: `opacity-100 transform translate-x-0` (visible, normal position)
- **Direction**: Horizontal slide from right to natural position
- **Purpose**: Suggests forward progression while maintaining secondary hierarchy

**Responsive Sizing**:

- **Small (sm)**: `h-4 w-4` (16px × 16px)
- **Medium (md)**: `h-5 w-5` (20px × 20px)  
- **Large (lg)**: `h-6 w-6` (24px × 24px)
- **Extra Large (xl)**: `h-7 w-7` (28px × 28px)
- **Full Width**: `h-6 w-6` (24px × 24px)

### 5. Click Handler with CSS Active States

```javascript
// Alpine.js component definition
Alpine.data("secondaryButton", () => ({
  async secondaryAction() {
    try {
      // Execute secondary action
      await this.handleSecondaryAction();

      // Gentle success indication
      this.showSuccessFeedback();
    } catch (error) {
      // Non-intrusive error handling
      this.handleError(error);
    }
  },

  async handleSecondaryAction() {
    // Implement specific secondary action logic
    // e.g., alternative navigation, optional save, etc.
  },

  showSuccessFeedback() {
    // Subtle success indication
    // Avoid overwhelming feedback
  },

  handleError(error) {
    // Gentle, supportive error messaging
    // Maintain non-pressuring experience
  },
}));
```

**Implementation Details**:

- **Immediate Click Feedback**: CSS active states (`active:bg-chrysocolla-green-100 active:scale-[0.98]`) provide instant visual confirmation
- **No Loading States**: Buttons maintain clean interaction without loading spinners or processing states
- **Non-Intrusive Feedback**: Gentle success and error indications
- **Optional Nature**: Reinforces that action is supplementary
- **Async Support**: Handles asynchronous operations smoothly

### 5. Responsive Icon Sizing

```html
<!-- For buttons with icons -->
<svg
  xmlns="http://www.w3.org/2000/svg"
  :class="{
    'h-4 w-4': window.innerWidth < 768,
    'h-5 w-5': window.innerWidth >= 768 && window.innerWidth < 1024,
    'h-6 w-6': window.innerWidth >= 1024 && window.innerWidth < 1440,
    'h-7 w-7': window.innerWidth >= 1440
  }"
  viewBox="0 0 20 20"
  fill="currentColor"
>
  <!-- Icon path here -->
</svg>
```

**Breakpoint System**:

- **Mobile** (`< 768px`): `16px × 16px` (h-4 w-4)
- **Tablet** (`768px - 1023px`): `20px × 20px` (h-5 w-5)
- **Desktop** (`1024px - 1439px`): `24px × 24px` (h-6 w-6)
- **Large Desktop** (`≥ 1440px`): `28px × 28px` (h-7 w-7)

**Dynamic Behavior**:

- Uses `window.innerWidth` for real-time viewport detection
- Automatically adjusts on window resize
- Maintains visual hierarchy across devices

## Responsive Button Sizing

```html
:class="{ // Small size 'px-sm py-xs text-small min-h-[44px] min-w-[44px]': size
=== 'sm', // Medium size (default) 'px-md py-sm text-base min-h-[44px]': size
=== 'md', // Large size 'px-lg py-md text-h4-mobile md:text-h4-tablet
lg:text-h4-desktop min-h-[52px]': size === 'lg', // Extra large size 'px-xl
py-lg text-h3-mobile md:text-h3-tablet lg:text-h3-desktop min-h-[60px]': size
=== 'xl', // Full width 'w-full': fullWidth, // Hover state background
'bg-chrysocolla-green-50': hover || focused }"
```

**Size Variations**:

- **Small**: Compact for space-constrained layouts
- **Medium**: Default size for general secondary actions
- **Large**: Enhanced visibility for important alternatives
- **Extra Large**: Maximum prominence for critical secondary actions
- **Full Width**: Spans container width for prominent secondary CTAs

## Dynamic Label System

```html
<span x-text="label"></span>
```

**Label Variations by Size**:

- **Small (sm)**: "Continue"
- **Medium (md)**: "Continue Secondary"
- **Large (lg)**: "Continue Secondary"
- **Extra Large (xl)**: "Continue Secondary"

## Interactive Features Summary

The Secondary Button provides alternative action support with coordinated Alpine.js interactive features designed for trauma-informed user experiences:

### Core Interactive Elements

1. **Hover State Management** - Dual state tracking with `hover` and `focused` variables
2. **Event System** - Comprehensive listeners optimized for secondary action context
3. **Tooltip System** - Supportive guidance for alternative actions
4. **Right-Side Arrow** - Subtle progression indicator with reduced visual weight
5. **Click Handler** - Gentle feedback for non-primary actions
6. **Responsive Icons** - Consistent sizing that maintains secondary hierarchy

### Animation Characteristics

Secondary button interactions emphasize subtlety and reduced visual pressure:

- **Gentle Hover Response**: Lighter background change vs. primary button
- **Outline Consistency**: Border-based design maintains throughout interactions
- **Subtle Arrow**: Same slide animation but inherits outline color scheme
- **Smooth Transitions**: Consistent timing promotes predictability
- **Scale Feedback**: Minimal `scale-[1.02]` transform for gentle confirmation

### Trauma-Informed Adaptations

- **Reduced Pressure**: Outline design creates less visual weight than primary
- **Optional Nature**: Visual hierarchy clearly indicates alternative choice
- **Consistent Patterns**: Familiar interaction model reduces cognitive load
- **Gentle Feedback**: Subdued animations prevent overwhelming experiences
- **Clear Boundaries**: Outline design provides clear interactive area definition

### Secondary Action Context

- **Alternative Paths**: Supports user choice without pressure
- **Complementary Actions**: Works alongside primary buttons effectively
- **Reduced Emphasis**: Appropriate visual weight for secondary importance
- **User Autonomy**: Empowers choice while maintaining clear hierarchy
- **Safe Exploration**: Encourages interaction without commitment anxiety

## Complete Alpine.js Implementation

```html
<!-- Secondary Button Component -->
<div x-data="secondaryButton" class="relative">
  <button
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @focus="focused = true"
    @blur="focused = false"
    @click="secondaryAction()"
    class="border-2 border-chrysocolla-green text-chrysocolla-green rounded-md transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-[1.02] hover:bg-chrysocolla-green-50 active:bg-chrysocolla-green-100 active:scale-[0.98]"
    :class="{
      'px-sm py-xs text-small min-h-[44px] min-w-[44px]': size === 'sm',
      'px-md py-sm text-base min-h-[44px]': size === 'md',
      'px-lg py-md text-h4-mobile md:text-h4-tablet lg:text-h4-desktop min-h-[52px]': size === 'lg',
      'px-xl py-lg text-h3-mobile md:text-h3-tablet lg:text-h3-desktop min-h-[60px]': size === 'xl',
      'w-full': fullWidth,
      'bg-chrysocolla-green-50': hover || focused
    }"
    :aria-label="ariaLabel"
  >
    <!-- Button text -->
    <span x-text="label"></span>
    
    <!-- Right-side hover arrow -->
    <svg
      x-show="hover"
      x-transition:enter="transition ease-out duration-300"
      x-transition:enter-start="opacity-0 transform translate-x-1"
      x-transition:enter-end="opacity-100 transform translate-x-0"
      xmlns="http://www.w3.org/2000/svg"
      :class="{
        'h-4 w-4': size === 'sm',
        'h-5 w-5': size === 'md',
        'h-6 w-6': size === 'lg',
        'h-7 w-7': size === 'xl',
        'h-6 w-6': size === 'full'
      }"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
        clip-rule="evenodd"
      />
    </svg>
  </button>

  <!-- Enhanced Tooltip -->
  <div
    x-show="hover || focused"
    x-transition:enter="transition ease-out duration-300"
    x-transition:enter-start="opacity-0 transform -translate-y-2"
    x-transition:enter-end="opacity-100 transform translate-y-0"
    class="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-selenite-white-50 text-grey-800 text-caption px-sm py-xs rounded-md shadow-soft mb-2 whitespace-nowrap z-10"
  >
    <span x-text="tooltip"></span>
  </div>
</div>

<!-- Alpine.js Component Definition -->
<script>
  document.addEventListener("alpine:init", () => {
    Alpine.data("secondaryButton", (config = {}) => ({
      // Configuration
      size: config.size || "md",
      label: config.label || "Continue Secondary",
      tooltip: config.tooltip || "Alternative option available",
      fullWidth: config.fullWidth || false,
      ariaLabel: config.ariaLabel || "Secondary action button",

      // State
      hover: false,
      focused: false,

      // Methods
      async secondaryAction() {
        try {
          // Call custom action handler if provided
          if (config.onClick) {
            await config.onClick();
          }

          // Default secondary action
          this.handleDefaultAction();
        } catch (error) {
          console.error("Secondary action failed:", error);
          this.handleError(error);
        }
      },

      handleDefaultAction() {
        // Implement default secondary behavior
        console.log("Secondary button clicked");
      },

      handleError(error) {
        // Gentle error handling for secondary actions
        // Show supportive, non-judgmental feedback
      },
    }));
  });
</script>
```

## Usage Examples

### Basic Implementation

```html
<div
  x-data="secondaryButton({ 
  size: 'md', 
  label: 'Save for Later',
  tooltip: 'Save your progress without submitting' 
})"
>
  <!-- Button markup here -->
</div>
```

### With Custom Action

```html
<div
  x-data="secondaryButton({ 
  size: 'lg',
  label: 'Preview',
  tooltip: 'Preview before submitting',
  onClick: async () => {
    // Custom preview logic
    await showPreview();
  }
})"
>
  <!-- Button markup here -->
</div>
```

### Alternative Navigation

```html
<div
  x-data="secondaryButton({ 
  label: 'Skip This Step',
  tooltip: 'Continue without completing this section',
  onClick: () => {
    // Navigate to next step
    navigateToNext();
  }
})"
>
  <!-- Button markup here -->
</div>
```

## Size Variations

### Small (sm)

- **Touchpoint**: 44x44px minimum
- **Use Case**: Space-constrained secondary actions
- **Text**: "Continue"
- **Icon Size**: 16px (h-4 w-4)
- **Padding**: px-sm py-xs

### Medium (md) - Default

- **Touchpoint**: 44x44px minimum
- **Use Case**: General secondary actions
- **Text**: "Continue Secondary"
- **Icon Size**: 20px (h-5 w-5)
- **Padding**: px-md py-sm

### Large (lg)

- **Touchpoint**: 52x52px minimum
- **Use Case**: Important alternative actions
- **Text**: "Continue Secondary"
- **Icon Size**: 24px (h-6 w-6)
- **Padding**: px-lg py-md

### Extra Large (xl)

- **Touchpoint**: 60x60px minimum
- **Use Case**: Critical alternative choices
- **Text**: "Continue Secondary"
- **Icon Size**: 28px (h-7 w-7)
- **Padding**: px-xl py-lg

### Full Width

- **Width**: 100% of container
- **Height**: Same as medium size
- **Use Case**: Secondary CTAs, form alternatives

## Accessibility Features

### ARIA Support

```html
aria-label="Secondary action - Save progress for later"
role="button" tabindex="0"
```

### Keyboard Navigation

- Full keyboard accessibility with Tab navigation
- Enter and Space key activation
- Clear focus states with subtle background change
- No keyboard traps

### Screen Reader Support

- Descriptive aria-labels indicating optional nature
- Active state confirmation
- Clear distinction from primary actions
- Alternative action context

### Touch Targets

- Minimum 44px touch target on all sizes
- Adequate spacing to prevent accidental activation
- Comfortable touch zones for mobile users
- Clear visual boundaries with border

## Trauma-Informed Considerations

1. **Reduced Pressure**: Outline style indicates optional nature
2. **Gentle Feedback**: Subtle hover effects don't startle users
3. **Clear Alternatives**: Provides choice without overwhelming
4. **Non-Judgmental**: No pressure to choose primary action
5. **Predictable Behavior**: Consistent with primary button patterns
6. **Supportive Options**: Enables user control and autonomy
7. **Calm Interactions**: Gentle visual changes maintain safety

## Usage Guidelines

### When to Use

- Alternative actions in forms
- Optional save or preview functions
- Secondary navigation paths
- "Skip" or "Later" options
- Alternative completion methods

### When Not to Use

- Primary actions (use primary button)
- Destructive actions (consider tertiary)
- Emergency actions (use emergency exit)
- When only one action is available

### Implementation Best Practices

- Pair with primary buttons for clear hierarchy
- Use descriptive labels that indicate optional nature
- Ensure sufficient color contrast for border and text
- Test with screen readers for clear differentiation
- Provide immediate click feedback with active states
- Consider placement relative to primary actions

## State Management

### Button States

- **Default**: Ready for interaction, transparent background
- **Hover**: Subtle background color appears
- **Focus**: Background color with focus indicators
- **Active/Clicked**: Subtle background change and scale-down for click feedback
- **Disabled**: Temporarily unavailable
- **Success**: Brief positive feedback (subtle)
- **Error**: Gentle error state (non-intrusive)

### State Transitions

```javascript
// State flow example
idle → hover/focus → click → active → success/error → idle
```

## Visual Hierarchy Principles

### Relationship to Primary Buttons

- **Lower Visual Weight**: Border vs solid background
- **Same Color Family**: Maintains design consistency
- **Similar Sizing**: Equal accessibility and usability
- **Complementary Placement**: Works alongside primary actions

### Interaction Feedback Levels

1. **Primary Button**: Bold color changes, prominent feedback
2. **Secondary Button**: Subtle background changes, gentle feedback
3. **Tertiary Button**: Minimal changes, text-only feedback

## Technical Requirements

- **Alpine.js**: Version 3.x for reactive functionality
- **Tailwind CSS**: For styling and responsive classes
- **Modern Browsers**: Support for CSS transforms and transitions
- **JavaScript Enabled**: Required for enhanced interactivity
- **Responsive Design**: Must work on all device sizes

## Testing Checklist

### Functionality

- [ ] Button responds to click/tap
- [ ] Hover states show subtle background
- [ ] Focus states work with keyboard navigation
- [ ] Active/clicked states provide immediate feedback
- [ ] Tooltip appears on hover and focus
- [ ] Responsive sizing works across breakpoints
- [ ] Border visibility maintained in all states

### Accessibility

- [ ] Screen reader distinguishes from primary buttons
- [ ] Keyboard navigation reaches button
- [ ] Focus visible with background change
- [ ] Touch target meets minimum size requirements
- [ ] Color contrast sufficient for border and text
- [ ] Active states provide clear click confirmation

### Visual Design

- [ ] Clear hierarchy with primary buttons
- [ ] Hover background appears smoothly
- [ ] Border weight consistent across sizes
- [ ] Icon sizing appropriate for each breakpoint
- [ ] No layout shifts during state changes

## Error Handling Patterns

### Gentle Error Display

```javascript
handleError(error) {
  // Show non-intrusive error message
  this.showErrorTooltip('Unable to complete action. Please try again.');

  // Maintain secondary button's gentle nature
  this.resetToDefaultState();
}
```

### Recovery Options

- Provide clear but non-pressuring next steps
- Maintain optional nature of action
- Offer alternative approaches
- Don't penalize user for attempting secondary action

## Maintenance Notes

- Monitor usage patterns vs primary buttons
- Test border visibility across different backgrounds
- Update labels to maintain optional nature
- Review accessibility compliance regularly
- Test after Alpine.js or Tailwind updates

## Related Components

This component works in conjunction with:

- Primary buttons for action hierarchy
- Tertiary buttons for minimal options
- Form validation systems
- Navigation components
- Modal dialogs and overlays
- Progress indicators

---

**Last Updated**: June 12, 2025  
**Version**: 1.0  
**Maintained by**: Dr. G's Lab & Festa Design Studio
