# Primary Button System Documentation

## Overview

The Primary Button is the main action component in the trauma-informed UI design system. It's designed to guide users through positive progression while maintaining a calming, encouraging presence that promotes safety and user confidence.

## Design Philosophy

- **Positive Progression**: Encourages forward movement through content
- **Calming Presence**: Chrysocolla-green color promotes safety and encouragement
- **Predictable Behavior**: Consistent styling and interaction patterns
- **User Empowerment**: Clear visual hierarchy without pressure

## Visual Design

### Color System

- **Primary Color**: `chrysocolla-green` - Calming, encouraging green
- **Hover State**: `chrysocolla-green-600` - Darker variant for feedback
- **Active/Clicked State**: `chrysocolla-green-700` - Darkest variant for immediate click feedback
- **Text Color**: `selenite-white-50` - High contrast for accessibility
- **Shadow**: `shadow-soft` - Gentle elevation for depth
- **Tooltip**: `selenite-white-50` background with `grey-800` text

### Visual Characteristics

- **Style**: Solid filled background
- **Border Radius**: Rounded corners (`rounded-md`)
- **Typography**: Responsive text sizing
- **Elevation**: Soft shadow for gentle depth

## Alpine.js Interactivity System

### 1. Hover State Management

```javascript
// Alpine.js data component for hover state
x-data="{ hover: false }"
```

**Purpose**: Tracks hover/focus state for enhanced user feedback and tooltip display.

**Implementation**:

- Uses reactive `hover` boolean variable
- Shared between mouse and keyboard interactions
- Controls tooltip visibility and enhanced feedback

### 2. Event Listeners

```html
@mouseenter="hover = true" @mouseleave="hover = false" @focus="hover = true"
@blur="hover = false" @click="primaryAction()"
```

**Event Types**:

- **`mouseenter`**: Triggered when mouse enters button area
- **`mouseleave`**: Triggered when mouse exits button area
- **`focus`**: Triggered when button receives keyboard focus
- **`blur`**: Triggered when button loses keyboard focus
- **`click`**: Triggers the primary action function

**Accessibility Considerations**:

- Both mouse and keyboard events update hover state
- Ensures consistent behavior across input methods
- Maintains predictable interaction patterns

### 3. Enhanced Tooltip System

```html
<div
  x-show="hover"
  x-transition:enter="transition ease-out duration-300"
  x-transition:enter-start="opacity-0 transform -translate-y-2"
  x-transition:enter-end="opacity-100 transform translate-y-0"
  class="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-selenite-white-50 text-grey-800 text-caption px-sm py-xs rounded-md shadow-soft mb-2 whitespace-nowrap"
>
  <span x-text="tooltip"></span>
</div>
```

**Features**:

- **Conditional Display**: `x-show="hover"` shows/hides based on hover state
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
- **Smooth Slide Animation**: Arrow slides in from right side
- **Entrance Effect**: `translate-x-1` to `translate-x-0` (slides from right to center)
- **Size Responsive**: Arrow scales with button size
- **Visual Progression**: Right-pointing arrow (→) indicating forward movement
- **Consistent Timing**: Matches overall button transition duration

**Animation Breakdown**:

- **Enter Start**: `opacity-0 transform translate-x-1` (invisible, 4px to the right)
- **Enter End**: `opacity-100 transform translate-x-0` (visible, normal position)
- **Direction**: Horizontal slide from right to natural position
- **Purpose**: Reinforces primary action and forward progression intent

**Responsive Sizing**:

- **Small (sm)**: `h-4 w-4` (16px × 16px)
- **Medium (md)**: `h-5 w-5` (20px × 20px)
- **Large (lg)**: `h-6 w-6` (24px × 24px)
- **Extra Large (xl)**: `h-7 w-7` (28px × 28px)
- **Full Width**: `h-6 w-6` (24px × 24px)

### 5. Click Handler with Immediate Feedback

```javascript
// Alpine.js component definition
Alpine.data("primaryButton", () => ({
  async primaryAction() {
    try {
      // Execute primary action
      await this.handlePrimaryAction();

      // Success feedback
      this.showSuccessFeedback();
    } catch (error) {
      // Error handling without startling user
      this.handleError(error);
    }
  },

  async handlePrimaryAction() {
    // Implement specific action logic here
    // e.g., form submission, navigation, etc.
  },

  showSuccessFeedback() {
    // Gentle success indication
    // Avoid jarring changes
  },

  handleError(error) {
    // Trauma-informed error handling
    // Provide clear, non-judgmental feedback
  },
}));
```

**Implementation Details**:

- **Immediate Click Feedback**: CSS active states provide instant visual confirmation
- **Error Handling**: Gentle, non-judgmental error messaging
- **Success Feedback**: Positive reinforcement without overwhelming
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
=== 'xl', // Full width 'w-full': fullWidth }"
```

**Size Variations**:

- **Small**: Compact for space-constrained layouts
- **Medium**: Default size for general use
- **Large**: Enhanced visibility for key actions
- **Extra Large**: Maximum prominence for critical actions
- **Full Width**: Spans container width for prominent CTAs

## Dynamic Label System

```html
<span x-text="label"></span>
```

**Label Variations by Size**:

- **Small (sm)**: "Continue"
- **Medium (md)**: "Continue Learning"
- **Large (lg)**: "Continue Learning"
- **Extra Large (xl)**: "Continue Learning"

## Interactive Features Summary

The Primary Button combines multiple Alpine.js-powered interactive features to create a comprehensive, trauma-informed user experience:

### Core Interactive Elements

1. **Hover State Management** - Reactive `hover` variable tracks mouse/keyboard interactions
2. **Event System** - Comprehensive listeners for mouse, keyboard, and click events
3. **Tooltip System** - Context-sensitive help that appears on hover/focus
4. **Right-Side Arrow** - Visual progression indicator that slides in on hover
5. **Click Handler** - Async-ready action processing with loading states
6. **Responsive Icons** - Dynamic sizing based on viewport and button size

### Animation Coordination

All interactive elements work together with coordinated timing:

- **Hover Detection**: Immediate state change on interaction
- **Tooltip Animation**: 300ms fade-in with upward movement
- **Arrow Animation**: Smooth slide from right with opacity transition
- **Button Feedback**: Subtle scale transform and color transition
- **Loading States**: Clear visual feedback during action processing

### Trauma-Informed Principles

- **Predictable Behavior**: Consistent animation timing and visual feedback
- **Gentle Transitions**: Smooth, non-startling state changes
- **Clear Intent**: Visual cues (arrow, tooltip) communicate purpose
- **User Control**: Immediate responsiveness to user actions
- **Safety Indicators**: Encouraging color scheme and positive progression cues

### Accessibility Integration

- **Multi-Modal Input**: Works with mouse, keyboard, and touch
- **Screen Reader Support**: Proper ARIA labels and state announcements
- **Focus Management**: Clear focus states and logical tab order
- **Size Requirements**: Minimum 44px touch targets across all sizes
- **High Contrast**: Sufficient color contrast for visibility

## Complete Alpine.js Implementation

```html
<!-- Primary Button Component -->
<div x-data="primaryButton" class="relative">
  <button
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @focus="hover = true"
    @blur="hover = false"
    @click="primaryAction()"
    class="bg-chrysocolla-green hover:bg-chrysocolla-green-600 text-selenite-white-50 rounded-md shadow-soft transition-all duration-300 flex items-center justify-center space-x-2"
    :class="{
      'px-sm py-xs text-small min-h-[44px] min-w-[44px]': size === 'sm',
      'px-md py-sm text-base min-h-[44px]': size === 'md',
      'px-lg py-md text-h4-mobile md:text-h4-tablet lg:text-h4-desktop min-h-[52px]': size === 'lg',
      'px-xl py-lg text-h3-mobile md:text-h3-tablet lg:text-h3-desktop min-h-[60px]': size === 'xl',
      'w-full': fullWidth,
      'opacity-75 cursor-wait': loading
    }"
    :disabled="loading"
    :aria-label="ariaLabel"
  >
    <!-- Loading indicator -->
    <svg
      x-show="loading"
      class="animate-spin h-4 w-4 mr-2"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>

    <!-- Icon (if present) -->
    <svg
      x-show="!loading && icon"
      :class="{
        'h-4 w-4': size === 'sm',
        'h-5 w-5': size === 'md',
        'h-6 w-6': size === 'lg',
        'h-7 w-7': size === 'xl'
      }"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <!-- Dynamic icon path based on icon prop -->
    </svg>

    <!-- Button text -->
    <span x-text="label"></span>
  </button>

  <!-- Enhanced Tooltip -->
  <div
    x-show="hover && !loading"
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
    Alpine.data("primaryButton", (config = {}) => ({
      // Configuration
      size: config.size || "md",
      label: config.label || "Continue Learning",
      tooltip: config.tooltip || "Click to proceed",
      icon: config.icon || null,
      fullWidth: config.fullWidth || false,
      ariaLabel: config.ariaLabel || "Primary action button",

      // State
      hover: false,
      loading: false,

      // Methods
      async primaryAction() {
        if (this.loading) return;

        this.loading = true;

        try {
          // Call custom action handler if provided
          if (config.onClick) {
            await config.onClick();
          }

          // Default action - could be navigation or form submission
          this.handleDefaultAction();
        } catch (error) {
          console.error("Primary action failed:", error);
          this.handleError(error);
        } finally {
          this.loading = false;
        }
      },

      handleDefaultAction() {
        // Implement default behavior
        console.log("Primary button clicked");
      },

      handleError(error) {
        // Trauma-informed error handling
        // Show gentle, non-judgmental feedback
      },
    }));
  });
</script>
```

## Usage Examples

### Basic Implementation

```html
<div
  x-data="primaryButton({ 
  size: 'md', 
  label: 'Continue Learning',
  tooltip: 'Proceed to next section' 
})"
>
  <!-- Button markup here -->
</div>
```

### With Custom Action

```html
<div
  x-data="primaryButton({ 
  size: 'lg',
  label: 'Submit Form',
  tooltip: 'Submit your information',
  onClick: async () => {
    // Custom form submission logic
    await submitForm();
  }
})"
>
  <!-- Button markup here -->
</div>
```

### Full Width CTA

```html
<div
  x-data="primaryButton({ 
  fullWidth: true,
  label: 'Get Started',
  tooltip: 'Begin your journey' 
})"
>
  <!-- Button markup here -->
</div>
```

## Size Variations

### Small (sm)

- **Touchpoint**: 44x44px minimum
- **Use Case**: Space-constrained layouts
- **Text**: "Continue"
- **Icon Size**: 16px (h-4 w-4)
- **Padding**: px-sm py-xs

### Medium (md) - Default

- **Touchpoint**: 44x44px minimum
- **Use Case**: General purpose actions
- **Text**: "Continue Learning"
- **Icon Size**: 20px (h-5 w-5)
- **Padding**: px-md py-sm

### Large (lg)

- **Touchpoint**: 52x52px minimum
- **Use Case**: Important progression points
- **Text**: "Continue Learning"
- **Icon Size**: 24px (h-6 w-6)
- **Padding**: px-lg py-md

### Extra Large (xl)

- **Touchpoint**: 60x60px minimum
- **Use Case**: Critical journey milestones
- **Text**: "Continue Learning"
- **Icon Size**: 28px (h-7 w-7)
- **Padding**: px-xl py-lg

### Full Width

- **Width**: 100% of container
- **Height**: Same as medium size
- **Use Case**: Primary CTAs, form submissions

## Accessibility Features

### ARIA Support

```html
aria-label="Primary action - Continue to next section" :disabled="loading"
role="button" tabindex="0"
```

### Keyboard Navigation

- Full keyboard accessibility with Tab navigation
- Enter and Space key activation
- Clear focus states with focus rings
- No keyboard traps

### Screen Reader Support

- Descriptive aria-labels for context
- Loading state announcements
- Error state communications
- Success feedback

### Touch Targets

- Minimum 44px touch target on all sizes
- Adequate spacing to prevent accidental activation
- Comfortable touch zones for mobile users

## Trauma-Informed Considerations

1. **Encouraging Progression**: Green color promotes safety and forward movement
2. **Gentle Feedback**: Smooth transitions prevent startling interactions
3. **Clear Intent**: Obvious visual hierarchy guides user decisions
4. **Non-Pressuring**: While prominent, doesn't create anxiety
5. **Predictable Behavior**: Consistent responses build user confidence
6. **Click Feedback**: Immediate active state confirmation builds confidence
7. **Error Handling**: Gentle, supportive error messages

## Usage Guidelines

### When to Use

- Primary actions in forms
- Main navigation progression
- Key call-to-action buttons
- Confirmation of positive actions
- Starting new processes or workflows

### When Not to Use

- Destructive actions (use secondary/tertiary)
- Optional or skippable actions
- Multiple primary actions on same screen
- Emergency or urgent actions (use emergency exit)

### Implementation Best Practices

- Limit to one primary button per screen section
- Use clear, action-oriented labels
- Test with screen readers and keyboard navigation
- Ensure sufficient color contrast
- Provide immediate click feedback with active states
- Test across all device sizes

## State Management

### Button States

- **Default**: Ready for interaction
- **Hover**: Enhanced visual feedback
- **Focus**: Keyboard navigation indicator
- **Active/Clicked**: Immediate feedback with darker color and scale-down
- **Disabled**: Temporarily unavailable
- **Success**: Action completed (brief state)
- **Error**: Action failed (with recovery options)

### State Transitions

```javascript
// State flow example
idle → hover → click → loading → success/error → idle
```

## Technical Requirements

- **Alpine.js**: Version 3.x for reactive functionality
- **Tailwind CSS**: For styling and responsive classes
- **Modern Browsers**: Support for CSS transforms and transitions
- **JavaScript Enabled**: Required for interactivity
- **Responsive Design**: Must work on all device sizes

## Testing Checklist

### Functionality

- [ ] Button responds to click/tap
- [ ] Hover states work on desktop
- [ ] Focus states work with keyboard navigation
- [ ] Loading states display correctly
- [ ] Tooltip appears and disappears correctly
- [ ] Responsive sizing works across breakpoints
- [ ] Custom actions execute properly

### Accessibility

- [ ] Screen reader announces button correctly
- [ ] Keyboard navigation reaches button
- [ ] Focus visible indicator present
- [ ] Touch target meets minimum size requirements
- [ ] High contrast ratios maintained
- [ ] Loading states announced to screen readers

### Performance

- [ ] Button responds immediately to interaction
- [ ] Smooth transitions and animations
- [ ] No layout shifts when tooltip appears
- [ ] Loading states don't block UI
- [ ] Error handling works gracefully

## Error Handling Patterns

### Gentle Error Display

```javascript
handleError(error) {
  // Show non-judgmental error message
  this.showErrorTooltip('Something went wrong. Please try again.');

  // Log for debugging without exposing to user
  console.error('Primary action error:', error);
}
```

### Recovery Options

- Provide clear next steps
- Avoid technical jargon
- Offer alternative actions
- Maintain user's progress when possible

## Maintenance Notes

- Monitor click-through rates and user feedback
- Update labels based on user testing
- Test after Alpine.js or Tailwind updates
- Review accessibility compliance regularly
- Update documentation when behavior changes

## Related Components

This component works in conjunction with:

- Secondary buttons for alternative actions
- Tertiary buttons for optional actions
- Form validation systems
- Loading indicators
- Success/error messaging
- Navigation systems

---

**Last Updated**: June 12, 2025  
**Version**: 1.0  
**Maintained by**: Dr. G's Lab & Festa Design Studio
