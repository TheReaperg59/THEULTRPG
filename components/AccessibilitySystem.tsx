import React, { createContext, useContext, useState, useEffect } from 'react';

// ============================================================================
// ♿ COMPREHENSIVE ACCESSIBILITY SYSTEM
// ============================================================================

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReaderEnabled: boolean;
  keyboardNavigation: boolean;
  colorBlindSupport: 'none' | 'deuteranopia' | 'protanopia' | 'tritanopia';
  fontSize: number; // 1.0 = normal, 1.5 = large, 2.0 = extra large
  focusIndicators: boolean;
  audioDescriptions: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSettings: (settings: Partial<AccessibilitySettings>) => void;
  announceToScreenReader: (message: string) => void;
  focusElement: (elementId: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('accessibilitySettings');
    return saved ? JSON.parse(saved) : {
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      screenReaderEnabled: false,
      keyboardNavigation: true,
      colorBlindSupport: 'none',
      fontSize: 1.0,
      focusIndicators: true,
      audioDescriptions: false
    };
  });

  useEffect(() => {
    // Apply accessibility settings to the document
    applyAccessibilitySettings(settings);
    
    // Save settings
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const announceToScreenReader = (message: string) => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  };

  const focusElement = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.focus();
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <AccessibilityContext.Provider value={{
      settings,
      updateSettings,
      announceToScreenReader,
      focusElement
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

function applyAccessibilitySettings(settings: AccessibilitySettings) {
  const root = document.documentElement;
  
  // High contrast mode
  if (settings.highContrast) {
    root.classList.add('high-contrast');
  } else {
    root.classList.remove('high-contrast');
  }
  
  // Large text
  if (settings.largeText) {
    root.classList.add('large-text');
  } else {
    root.classList.remove('large-text');
  }
  
  // Reduced motion
  if (settings.reducedMotion) {
    root.classList.add('reduced-motion');
  } else {
    root.classList.remove('reduced-motion');
  }
  
  // Color blind support
  root.setAttribute('data-colorblind-filter', settings.colorBlindSupport);
  
  // Font size
  root.style.fontSize = `${settings.fontSize}rem`;
  
  // Focus indicators
  if (settings.focusIndicators) {
    root.classList.add('focus-indicators');
  } else {
    root.classList.remove('focus-indicators');
  }
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}

// Accessible Button Component
export function AccessibleButton({ 
  children, 
  onClick, 
  disabled = false,
  ariaLabel,
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  [key: string]: any;
}) {
  const { announceToScreenReader } = useAccessibility();
  
  const handleClick = () => {
    if (onClick && !disabled) {
      onClick();
      if (ariaLabel) {
        announceToScreenReader(`${ariaLabel} activated`);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      className={`accessible-button ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      {...props}
    >
      {children}
    </button>
  );
}

// Skip Navigation Component
export function SkipNavigation() {
  return (
    <a 
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50"
    >
      Skip to main content
    </a>
  );
}

// Accessibility Settings Panel
export function AccessibilityPanel() {
  const { settings, updateSettings } = useAccessibility();

  return (
    <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-6 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Accessibility Settings</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            High Contrast Mode
          </label>
          <input
            type="checkbox"
            checked={settings.highContrast}
            onChange={(e) => updateSettings({ highContrast: e.target.checked })}
            className="accent-blue-500"
            aria-describedby="high-contrast-desc"
          />
        </div>
        <p id="high-contrast-desc" className="text-xs text-gray-400">
          Increases contrast for better visibility
        </p>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Large Text
          </label>
          <input
            type="checkbox"
            checked={settings.largeText}
            onChange={(e) => updateSettings({ largeText: e.target.checked })}
            className="accent-blue-500"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Reduce Motion
          </label>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
            className="accent-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Color Blind Support
          </label>
          <select
            value={settings.colorBlindSupport}
            onChange={(e) => updateSettings({ colorBlindSupport: e.target.value as any })}
            className="w-full bg-gray-700 text-white rounded px-3 py-2"
          >
            <option value="none">None</option>
            <option value="deuteranopia">Deuteranopia (Green-blind)</option>
            <option value="protanopia">Protanopia (Red-blind)</option>
            <option value="tritanopia">Tritanopia (Blue-blind)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Font Size: {settings.fontSize}x
          </label>
          <input
            type="range"
            min="0.8"
            max="2.0"
            step="0.1"
            value={settings.fontSize}
            onChange={(e) => updateSettings({ fontSize: parseFloat(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Enhanced Focus Indicators
          </label>
          <input
            type="checkbox"
            checked={settings.focusIndicators}
            onChange={(e) => updateSettings({ focusIndicators: e.target.checked })}
            className="accent-blue-500"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Screen Reader Support
          </label>
          <input
            type="checkbox"
            checked={settings.screenReaderEnabled}
            onChange={(e) => updateSettings({ screenReaderEnabled: e.target.checked })}
            className="accent-blue-500"
          />
        </div>
      </div>
    </div>
  );
}

// Keyboard Navigation Hook
export function useKeyboardNavigation() {
  const { settings } = useAccessibility();
  
  useEffect(() => {
    if (!settings.keyboardNavigation) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Tab navigation enhancement
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
      
      // Escape key handling
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('[role="dialog"]');
        modals.forEach(modal => {
          if (modal instanceof HTMLElement) {
            const closeButton = modal.querySelector('[aria-label*="close"]') as HTMLElement;
            if (closeButton) {
              closeButton.click();
            }
          }
        });
      }
    };
    
    const handleMouseDown = () => {
      document.body.classList.remove('keyboard-navigation');
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [settings.keyboardNavigation]);
}

// ARIA Live Region Component
export function LiveRegion({ 
  children, 
  politeness = 'polite' 
}: { 
  children: React.ReactNode; 
  politeness?: 'polite' | 'assertive' | 'off';
}) {
  return (
    <div 
      aria-live={politeness}
      aria-atomic="true"
      className="sr-only"
    >
      {children}
    </div>
  );
}