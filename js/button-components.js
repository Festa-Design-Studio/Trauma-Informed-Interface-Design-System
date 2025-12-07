// Button Components for Trauma-Informed UI Design System
// Alpine.js components for Emergency Exit, Primary, Secondary, and Tertiary buttons

document.addEventListener('alpine:init', () => {
  // Emergency Exit Button Component
  Alpine.data('emergencyExit', (config = {}) => ({
    // Configuration
    size: config.size || 'md',
    position: config.position || 'bottom-right',
    exitUrl: config.exitUrl || 'https://www.google.com',
    
    // State
    hover: false,
    
    // Methods
    exit() {
      // Immediate exit without confirmation
      window.location.href = this.exitUrl;
    },
    
    getPositionClasses() {
      const positions = {
        'bottom-right': 'bottom-4 right-4',
        'bottom-left': 'bottom-4 left-4',
        'top-right': 'top-4 right-4',
        'top-left': 'top-4 left-4'
      };
      return positions[this.position] || positions['bottom-right'];
    }
  }));

  // Primary Button Component
  Alpine.data('primaryButton', (config = {}) => ({
    // Configuration
    size: config.size || 'md',
    label: config.label || 'Continue Learning',
    tooltip: config.tooltip || 'Click to proceed',
    icon: config.icon || null,
    fullWidth: config.fullWidth || false,
    ariaLabel: config.ariaLabel || 'Primary action button',
    
    // State
    hover: false,
    loading: false,
    success: false,
    error: false,
    
    // Methods
    async primaryAction() {
      if (this.loading) return;
      
      this.loading = true;
      this.error = false;
      this.success = false;
      
      try {
        // Call custom action handler if provided
        if (config.onClick) {
          await config.onClick();
        } else {
          // Default action - simulate async operation
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
        
        // Show success feedback
        this.success = true;
        setTimeout(() => {
          this.success = false;
        }, 2000);
        
      } catch (error) {
        console.error('Primary action failed:', error);
        this.error = true;
        setTimeout(() => {
          this.error = false;
        }, 3000);
      } finally {
        this.loading = false;
      }
    },
    
    getButtonLabel() {
      if (this.loading) return 'Processing...';
      if (this.success) return 'Success!';
      if (this.error) return 'Try Again';
      return this.label;
    }
  }));

  // Secondary Button Component
  Alpine.data('secondaryButton', (config = {}) => ({
    // Configuration
    size: config.size || 'md',
    label: config.label || 'Browse Options',
    tooltip: config.tooltip || 'Alternative option available',
    icon: config.icon || null,
    fullWidth: config.fullWidth || false,
    ariaLabel: config.ariaLabel || 'Secondary action button',
    
    // State
    hover: false,
    focused: false,
    processing: false,
    
    // Methods
    async secondaryAction() {
      if (this.processing) return;
      
      this.processing = true;
      
      try {
        // Call custom action handler if provided
        if (config.onClick) {
          await config.onClick();
        } else {
          // Default action
          await new Promise(resolve => setTimeout(resolve, 1500));
        }
        
      } catch (error) {
        console.error('Secondary action failed:', error);
      } finally {
        this.processing = false;
      }
    }
  }));

  // Tertiary Button Component
  Alpine.data('tertiaryButton', (config = {}) => ({
    // Configuration
    size: config.size || 'md',
    label: config.label || 'Learn More',
    confirmLabel: config.confirmLabel || 'Click again to confirm',
    tooltip: config.tooltip || 'Optional action available',
    icon: config.icon || null,
    fullWidth: config.fullWidth || false,
    requiresConfirmation: config.requiresConfirmation || false,
    ariaLabel: config.ariaLabel || 'Optional action button',
    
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
        } else {
          // Default action
          console.log('Tertiary button clicked');
        }
        
      } catch (error) {
        console.error('Tertiary action failed:', error);
      } finally {
        this.confirming = false;
      }
    }
  }));

  // Button Demo Component for testing states
  Alpine.data('buttonDemo', () => ({
    // Demo states
    showTooltips: true,
    simulateLoading: true,
    
    // Demo methods
    async handlePrimaryClick() {
      console.log('Primary button clicked');
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Primary action completed');
    },
    
    async handleSecondaryClick() {
      console.log('Secondary button clicked');
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Secondary action completed');
    },
    
    handleTertiaryClick() {
      console.log('Tertiary button clicked');
    },
    
    handleEmergencyExit() {
      console.log('Emergency exit clicked - would redirect to safety');
      // In demo mode, just log instead of redirecting
    }
  }));
});