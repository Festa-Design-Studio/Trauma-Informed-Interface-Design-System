# Tertiary Button System Documentation

## Overview

The Tertiary Button provides the most minimal action option in the trauma-informed UI design system. It enables content skipping and optional navigation choices with minimal visual presence, reducing cognitive load and decision pressure for users.

## Design Philosophy

- **Minimal Presence**: Least visual weight to reduce decision pressure
- **Optional Navigation**: Enables skipping and alternative paths
- **Cognitive Ease**: Minimal styling reduces mental load
- **User Autonomy**: Supports user choice without pressure

## Visual Design

### Color System

- **Text Color**: `chrysocolla-green` - Calm, consistent with button family
- **Hover State**: `chrysocolla-green-600` - Slightly darker for feedback
- **Background**: Transparent (no background or border)
- **Focus Ring**: `chrysocolla-green-400` - Clear accessibility indicator
- **Tooltip**: `selenite-white-50` background with `grey-800` text

### Visual Characteristics

- **Style**: Text-only with no background or border
- **Typography**: Responsive text sizing
- **Elevation**: No shadow (completely flat)
- **Spacing**: Minimal padding for touch targets

## Alpine.js Interactivity System

### 1. Hover State Management

```javascript
// Alpine.js data component for hover state
x-data="{ hover: false, focused: false }"
```

**Purpose**: Tracks hover and focus states for minimal, non-intrusive feedback.

**Implementation**:

- Uses reactive `hover` and `focused` boolean variables
- Provides subtle text color changes only
- Controls tooltip visibility for optional guidance

### 2. Event Listeners

```html
@mouseenter="hover = true" @mouseleave="hover = false" @focus="focused = true"
@blur="focused = false" @click="tertiaryAction()"
```

**Event Types**:

- **`mouseenter`**: Triggered when mouse enters button area
- **`mouseleave`**: Triggered when mouse exits button area
- **`focus`**: Triggered when button receives keyboard focus
- **`blur`**: Triggered when button loses keyboard focus
- **`click`**: Triggers the tertiary action function

**Accessibility Considerations**:

- Minimal visual changes maintain calm experience
- Separate tracking for hover vs focus states
- Ensures accessibility without overwhelming feedback

### 3. Gentle Tooltip System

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
- **Consistent Animation**: 300ms transition matching other button types
- **Standard Entrance**: Movement (`-translate-y-2`) consistent with system
- **Dynamic Content**: Uses `x-text="tooltip"` for flexible messaging
- **Coordinated Timing**: Matches arrow animation for unified interaction

**Animation Breakdown**:

- **Enter Start**: `opacity-0 transform -translate-y-2` (invisible, 2px down)
- **Enter End**: `opacity-100 transform translate-y-0` (visible, normal position)
- **Duration**: 300ms for consistency with button system standards

### 4. Left-Side Skip Arrow Icon with Hover Animation

```html
<svg
  x-show="hover"
  x-transition:enter="transition ease-out duration-300"
  x-transition:enter-start="opacity-0 transform translate-x-[-0.25rem]"
  x-transition:enter-end="opacity-100 transform translate-x-0"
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
    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
    clip-rule="evenodd"
  />
</svg>
```

**Features**:

- **Hover-Activated**: Icon slides in from left on hover (`x-show="hover"`)
- **Smooth Animation**: 300ms slide-in animation matching other button types
- **Skip Indicator**: Right-pointing arrow (→) suggesting forward skip action
- **Size Responsive**: Scales with button size for visual consistency
- **Color Inheritance**: Uses `currentColor` to match text color
- **Left-Side Positioning**: Positioned on left side to distinguish from primary/secondary arrows
- **Accessibility**: Provides visual context for skip action on interaction

**Animation Breakdown**:

- **Enter Start**: `opacity-0 transform translate-x-[-0.25rem]` (invisible, 4px to the left)
- **Enter End**: `opacity-100 transform translate-x-0` (visible, normal position)
- **Direction**: Horizontal slide from left to natural position
- **Duration**: 300ms for consistency with primary and secondary buttons
- **Purpose**: Reinforces skip/optional functionality while maintaining hover interactivity

**Visual Purpose**:

- **Skip Navigation**: Indicates the button helps skip content
- **Forward Movement**: Right arrow suggests skipping ahead
- **Optional Nature**: Icon reinforces that this action is optional
- **Consistency**: Maintains design language across button family

**Responsive Sizing**:

- **Small (sm)**: `h-4 w-4` (16px × 16px)
- **Medium (md)**: `h-5 w-5` (20px × 20px)
- **Large (lg)**: `h-6 w-6` (24px × 24px)
- **Extra Large (xl)**: `h-7 w-7` (28px × 28px)
- **Full Width**: `h-6 w-6` (24px × 24px)

### 5. Minimal Click Handler

```javascript
// Alpine.js component definition
Alpine.data("tertiaryButton", () => ({
  confirming: false,

  async tertiaryAction() {
    // For critical actions, show brief confirmation
    if (this.requiresConfirmation && !this.confirming) {
      this.showConfirmation();
      return;
    }

    try {
      // Execute tertiary action
      await this.handleTertiaryAction();

      // Minimal success feedback
      this.showMinimalFeedback();
    } catch (error) {
      // Very gentle error handling
      this.handleError(error);
    }
  },

  async handleTertiaryAction() {
    // Implement specific tertiary action logic
    // e.g., skip section, learn more, etc.
  },

  showConfirmation() {
    // Brief, non-intrusive confirmation
    this.confirming = true;
    setTimeout(() => {
      this.confirming = false;
    }, 3000);
  },

  showMinimalFeedback() {
    // Very subtle success indication
    // Often just completing the action is feedback enough
  },

  handleError(error) {
    // Extremely gentle error messaging
    // Maintain the minimal, non-pressuring experience
  },
}));
```

**Implementation Details**:

- **Minimal Processing States**: Very subtle or no visual changes
- **Optional Confirmation**: For actions that might need verification
- **Gentle Feedback**: Often the completed action is feedback enough
- **Error Handling**: Extremely gentle, supportive messaging

### 5. Responsive Icon Sizing (Optional)

```html
<!-- For buttons with icons (rarely used) -->
<svg
  x-show="icon"
  xmlns="http://www.w3.org/2000/svg"
  :class="{
    'h-3 w-3': window.innerWidth < 768,
    'h-4 w-4': window.innerWidth >= 768 && window.innerWidth < 1024,
    'h-4 w-4': window.innerWidth >= 1024 && window.innerWidth < 1440,
    'h-5 w-5': window.innerWidth >= 1440
  }"
  viewBox="0 0 20 20"
  fill="currentColor"
>
  <!-- Icon path here -->
</svg>
```

**Breakpoint System** (Smaller than other buttons):

- **Mobile** (`< 768px`): `12px × 12px` (h-3 w-3)
- **Tablet** (`768px - 1023px`): `16px × 16px` (h-4 w-4)
- **Desktop** (`1024px - 1439px`): `16px × 16px` (h-4 w-4)
- **Large Desktop** (`≥ 1440px`): `20px × 20px` (h-5 w-5)

**Icon Usage Guidelines**:

- Use sparingly to maintain minimal nature
- Prefer text-only for most tertiary buttons
- Icons should be subtle and supportive

## Responsive Button Sizing

```html
:class="{ // Small size 'px-sm py-xs text-small min-h-[44px] min-w-[44px]': size
=== 'sm', // Medium size (default) 'px-md py-sm text-base min-h-[44px]': size
=== 'md', // Large size 'px-lg py-md text-h4-mobile md:text-h4-tablet
lg:text-h4-desktop min-h-[52px]': size === 'lg', // Extra large size 'px-xl
py-lg text-h3-mobile md:text-h3-tablet lg:text-h3-desktop min-h-[60px]': size
=== 'xl', // Full width 'w-full': fullWidth, // Hover state (subtle text color
change) 'text-chrysocolla-green-600': hover || focused }"
```

**Size Variations**:

- **Small**: Minimal presence for subtle options
- **Medium**: Default size for general tertiary actions
- **Large**: Enhanced visibility for important optional actions
- **Extra Large**: Maximum size while maintaining minimal styling
- **Full Width**: Spans container width for optional navigation

## Dynamic Label System

```html
<span x-text="label"></span>
```

**Common Label Patterns**:

- **Skip Actions**: "Skip", "Skip This Step", "Continue Without"
- **Learn More**: "Learn More", "More Information", "Details"
- **Optional Actions**: "Maybe Later", "Not Now", "Cancel"
- **Navigation**: "Back", "Previous", "Return"

## Interactive Features Summary

The Tertiary Button provides minimal, optional action support with the most subtle Alpine.js interactive features in the trauma-informed button system:

### Core Interactive Elements

1. **Hover State Management** - Lightweight state tracking for minimal interactions
2. **Event System** - Streamlined listeners focused on optional action context
3. **Tooltip System** - Brief, helpful guidance with faster animations (200ms)
4. **Left-Side Skip Icon** - Always-visible skip indicator (no hover animation)
5. **Click Handler** - Minimal feedback with confirmation support for critical actions
6. **Responsive Icons** - Consistent sizing maintaining minimal visual weight

### Minimal Animation Approach

Tertiary button interactions emphasize subtlety and non-intrusive feedback:

- **Text-Only Styling**: Underlined text maintains minimal visual weight
- **Quick Tooltip**: Faster 200ms animation reduces perceived interruption
- **Static Icon**: Always-visible skip arrow provides constant context
- **Color-Only Hover**: Simple text color change (`chrysocolla-green` to `chrysocolla-green-600`)
- **Micro Movement**: Subtle `translate-x-0.5` on hover for gentle feedback

### Trauma-Informed Design Philosophy

- **Minimal Pressure**: Lowest visual hierarchy reduces anxiety about decisions
- **Optional Nature**: Design clearly communicates non-required action
- **Skip Patterns**: Empowers users to bypass potentially triggering content
- **Quick Interactions**: Fast animations respect user's desire to move quickly
- **Clear Intent**: Skip icon provides immediate context without explanation needed

### Optional Action Context

- **Skip Functionality**: Primary use case for bypassing content
- **Low-Stakes Decisions**: Reduces pressure on user choices
- **Escape Routes**: Provides safe alternatives to primary actions
- **User Autonomy**: Maximum respect for user agency and choice
- **Minimal Cognitive Load**: Simple interaction patterns reduce mental effort

### Confirmation Support

For critical tertiary actions (like "Delete" or "Reset"):

- **Brief Confirmation**: Shows temporary confirmation state
- **Gentle Recovery**: Easy reversal of accidental activations
- **Clear Messaging**: Simple, non-judgmental confirmation text
- **Quick Dismissal**: Confirmation automatically dismisses after brief delay

## Complete Alpine.js Implementation

```html
<!-- Tertiary Button Component -->
<div x-data="tertiaryButton" class="relative">
  <button
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @focus="focused = true"
    @blur="focused = false"
    @click="tertiaryAction()"
    class="text-chrysocolla-green transition-all duration-200 flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-chrysocolla-green-400 focus:ring-opacity-50 rounded-sm"
    :class="{
      'px-sm py-xs text-small min-h-[44px] min-w-[44px]': size === 'sm',
      'px-md py-sm text-base min-h-[44px]': size === 'md',
      'px-lg py-md text-h4-mobile md:text-h4-tablet lg:text-h4-desktop min-h-[52px]': size === 'lg',
      'px-xl py-lg text-h3-mobile md:text-h3-tablet lg:text-h3-desktop min-h-[60px]': size === 'xl',
      'w-full': fullWidth,
      'text-chrysocolla-green-600': hover || focused,
      'opacity-75': confirming
    }"
    :disabled="confirming"
    :aria-label="ariaLabel"
  >
    <!-- Confirmation indicator (very subtle) -->
    <span x-show="confirming" class="text-xs opacity-75 mr-1"> Confirm? </span>

    <!-- Icon (if present and minimal) -->
    <svg
      x-show="!confirming && icon"
      :class="{
        'h-3 w-3': size === 'sm',
        'h-4 w-4': size === 'md',
        'h-4 w-4': size === 'lg',
        'h-5 w-5': size === 'xl'
      }"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <!-- Dynamic icon path based on icon prop -->
    </svg>

    <!-- Button text -->
    <span x-text="confirming ? confirmLabel : label"></span>
  </button>

  <!-- Gentle Tooltip -->
  <div
    x-show="(hover || focused) && !confirming"
    x-transition:enter="transition ease-out duration-200"
    x-transition:enter-start="opacity-0 transform -translate-y-1"
    x-transition:enter-end="opacity-100 transform translate-y-0"
    class="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-selenite-white-50 text-grey-800 text-caption px-sm py-xs rounded-md shadow-soft mb-2 whitespace-nowrap z-10"
  >
    <span x-text="tooltip"></span>
  </div>
</div>

<!-- Alpine.js Component Definition -->
<script>
  document.addEventListener("alpine:init", () => {
    Alpine.data("tertiaryButton", (config = {}) => ({
      // Configuration
      size: config.size || "md",
      label: config.label || "Learn More",
      confirmLabel: config.confirmLabel || "Click again to confirm",
      tooltip: config.tooltip || "Optional action available",
      icon: config.icon || null,
      fullWidth: config.fullWidth || false,
      requiresConfirmation: config.requiresConfirmation || false,
      ariaLabel: config.ariaLabel || "Optional action button",

      // State
      hover: false,
      focused: false,
      confirming: false,

      // Methods
      async tertiaryAction() {
        // Handle confirmation flow for critical actions
        if (this.requiresConfirmation && !this.confirming) {
          this.confirming = true;
          setTimeout(() => {
            if (this.confirming) this.confirming = false;
          }, 3000);
          return;
        }

        try {
          // Call custom action handler if provided
          if (config.onClick) {
            await config.onClick();
          }

          // Default tertiary action
          this.handleDefaultAction();
        } catch (error) {
          console.error("Tertiary action failed:", error);
          this.handleError(error);
        } finally {
          this.confirming = false;
        }
      },

      handleDefaultAction() {
        // Implement default tertiary behavior
        console.log("Tertiary button clicked");
      },

      handleError(error) {
        // Very gentle error handling for tertiary actions
        // Often no feedback needed
      },
    }));
  });
</script>
```

## Usage Examples

### Skip Action

```html
<div
  x-data="tertiaryButton({ 
  label: 'Skip This Step',
  tooltip: 'Continue without completing this section',
  onClick: () => navigateToNext()
})"
>
  <!-- Button markup here -->
</div>
```

### Learn More

```html
<div
  x-data="tertiaryButton({ 
  label: 'Learn More',
  tooltip: 'Additional information about this feature',
  onClick: () => showMoreInfo()
})"
>
  <!-- Button markup here -->
</div>
```

### Optional Action with Confirmation

```html
<div
  x-data="tertiaryButton({ 
  label: 'Clear All Data',
  confirmLabel: 'Click to confirm',
  tooltip: 'Remove all saved information',
  requiresConfirmation: true,
  onClick: async () => {
    await clearUserData();
  }
})"
>
  <!-- Button markup here -->
</div>
```

## Size Variations

### Small (sm)

- **Touchpoint**: 44x44px minimum
- **Use Case**: Subtle optional actions
- **Text**: Minimal labels
- **Icon Size**: 12px (h-3 w-3) if needed
- **Padding**: px-sm py-xs

### Medium (md) - Default

- **Touchpoint**: 44x44px minimum
- **Use Case**: General optional actions
- **Text**: Clear but minimal labels
- **Icon Size**: 16px (h-4 w-4) if needed
- **Padding**: px-md py-sm

### Large (lg)

- **Touchpoint**: 52x52px minimum
- **Use Case**: Important optional actions
- **Text**: Descriptive labels
- **Icon Size**: 16px (h-4 w-4) if needed
- **Padding**: px-lg py-md

### Extra Large (xl)

- **Touchpoint**: 60x60px minimum
- **Use Case**: Prominent optional actions
- **Text**: Full descriptive labels
- **Icon Size**: 20px (h-5 w-5) if needed
- **Padding**: px-xl py-lg

### Full Width

- **Width**: 100% of container
- **Height**: Same as medium size
- **Use Case**: Optional navigation, skip sections

## Accessibility Features

### ARIA Support

```html
aria-label="Optional action - Learn more about this feature"
:disabled="confirming" role="button" tabindex="0"
```

### Keyboard Navigation

- Full keyboard accessibility with Tab navigation
- Enter and Space key activation
- Clear focus ring indicator (green)
- No keyboard traps

### Screen Reader Support

- Descriptive aria-labels emphasizing optional nature
- Confirmation state announcements
- Clear indication of minimal importance
- Context for optional actions

### Touch Targets

- Minimum 44px touch target on all sizes
- Adequate spacing despite minimal styling
- Clear boundaries with focus states
- Comfortable interaction zones

## Trauma-Informed Considerations

1. **Minimal Pressure**: Text-only style indicates low importance
2. **Calm Interactions**: Subtle color changes only
3. **User Autonomy**: Supports choice without guilt
4. **Non-Intrusive**: Doesn't compete with primary actions
5. **Gentle Feedback**: Minimal visual changes maintain calm
6. **Optional Nature**: Clear that action is not required
7. **Cognitive Ease**: Reduces decision fatigue

## Usage Guidelines

### When to Use

- Skip or bypass options
- "Learn more" informational links
- Optional navigation paths
- Cancel or back actions
- "Maybe later" deferrals
- Non-critical feature access

### When Not to Use

- Primary actions (use primary button)
- Important alternatives (use secondary button)
- Destructive actions requiring emphasis
- Emergency or critical actions

### Implementation Best Practices

- Use sparingly to maintain minimal nature
- Pair with clear primary and secondary actions
- Use descriptive labels that indicate optional nature
- Ensure focus states are visible
- Test with screen readers for proper hierarchy
- Consider placement to avoid accidental activation

## State Management

### Button States

- **Default**: Minimal text appearance
- **Hover**: Subtle text color darkening
- **Focus**: Green focus ring with text color change
- **Confirming**: Brief confirmation state for critical actions
- **Disabled**: Reduced opacity (rarely used)
- **Success**: Usually no visual feedback needed
- **Error**: Minimal error indication if any

### State Transitions

```javascript
// State flow example
idle → hover/focus → click → [confirming] → action → idle
```

## Visual Hierarchy in Button System

### Complete Button Hierarchy

1. **Emergency Exit**: Red, always visible, immediate action
2. **Primary Button**: Green solid, main actions
3. **Secondary Button**: Green outline, alternative actions
4. **Tertiary Button**: Green text, optional actions

### Interaction Intensity Levels

- **Emergency**: Immediate, no confirmation
- **Primary**: Prominent feedback, clear progression
- **Secondary**: Moderate feedback, alternative choice
- **Tertiary**: Minimal feedback, optional exploration

## Common Use Cases

### Skip Patterns

```html
<!-- Skip tutorial step -->
<div
  x-data="tertiaryButton({ 
  label: 'Skip Tutorial',
  tooltip: 'Continue without tutorial' 
})"
>
  <!-- Skip form section -->
  <div
    x-data="tertiaryButton({ 
  label: 'Skip This Section',
  tooltip: 'Leave blank and continue' 
})"
  ></div>
</div>
```

### Learn More Patterns

```html
<!-- Additional information -->
<div
  x-data="tertiaryButton({ 
  label: 'Learn More',
  tooltip: 'Additional details about this feature' 
})"
>
  <!-- Help documentation -->
  <div
    x-data="tertiaryButton({ 
  label: 'Help',
  tooltip: 'Get help with this step' 
})"
  ></div>
</div>
```

### Navigation Patterns

```html
<!-- Back navigation -->
<div
  x-data="tertiaryButton({ 
  label: 'Back',
  tooltip: 'Return to previous step' 
})"
>
  <!-- Cancel action -->
  <div
    x-data="tertiaryButton({ 
  label: 'Cancel',
  tooltip: 'Exit without saving changes' 
})"
  ></div>
</div>
```

## Technical Requirements

- **Alpine.js**: Version 3.x for reactive functionality
- **Tailwind CSS**: For styling and responsive classes
- **Modern Browsers**: Support for CSS focus rings and transitions
- **JavaScript Enabled**: Required for enhanced interactivity
- **Responsive Design**: Must work on all device sizes

## Testing Checklist

### Functionality

- [ ] Button responds to click/tap
- [ ] Hover states show subtle text color change
- [ ] Focus states display green focus ring
- [ ] Confirmation flow works for critical actions
- [ ] Tooltip appears on hover and focus
- [ ] Responsive sizing maintains touch targets

### Accessibility

- [ ] Screen reader identifies as optional action
- [ ] Keyboard navigation reaches button
- [ ] Green focus ring clearly visible
- [ ] Touch target meets minimum size requirements
- [ ] Text color contrast sufficient
- [ ] Hierarchy clear compared to other buttons

### Visual Design

- [ ] Minimal appearance maintained
- [ ] Clear hierarchy with primary/secondary buttons
- [ ] Text color changes subtle but noticeable
- [ ] Focus ring doesn't interfere with layout
- [ ] Icon sizing appropriate if used

## Error Handling Patterns

### Minimal Error Display

```javascript
handleError(error) {
  // Often no visual error needed for tertiary actions
  // Log for debugging but don't overwhelm user
  console.error('Tertiary action error:', error);

  // If error display needed, make it very gentle
  if (this.showErrors) {
    this.showMinimalError('Action unavailable right now');
  }
}
```

### Error Recovery

- Usually no recovery needed for tertiary actions
- Simply allow user to try again
- Don't penalize or highlight failures
- Maintain calm, non-pressuring experience

## Maintenance Notes

- Monitor usage patterns to ensure actions remain optional
- Review labels to maintain clear optional nature
- Test text color contrast on different backgrounds
- Update documentation when new patterns emerge
- Test after Alpine.js or Tailwind updates

## Related Components

This component works in conjunction with:

- Primary and secondary buttons for action hierarchy
- Navigation systems for skip patterns
- Modal dialogs for learn more actions
- Help systems and documentation
- Form validation for optional fields
- Progress indicators for skippable steps

---

**Last Updated**: June 12, 2025  
**Version**: 1.0  
**Maintained by**: Dr. G's Lab & Festa Design Studio
