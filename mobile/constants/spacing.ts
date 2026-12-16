/**
 * Design System - Spacing
 * Consistent spacing scale for padding, margins, and gaps
 */

export const Spacing = {
  // Base unit: 4px
  xs: 4,       // Extra small
  sm: 8,       // Small
  md: 12,      // Medium
  lg: 16,      // Large
  xl: 20,      // Extra large
  xxl: 24,     // 2X Large
  xxxl: 32,    // 3X Large
  
  // Common combinations
  screenPadding: 16,
  screenPaddingHorizontal: 16,
  screenPaddingVertical: 20,
  
  // Card spacing
  cardPadding: 16,
  cardBorderRadius: 12,
  
  // Component spacing
  inputHeight: 48,
  buttonHeight: 48,
  button: 12,  // Button padding vertical
  touchableMinHeight: 44,
  
  // Gap between items
  itemGap: 8,
  sectionGap: 16,
  screenGap: 24,
};

export const BorderRadius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
};

export const FontSize = {
  xs: 10,
  sm: 12,
  caption: 12,  // Alias for caption text
  base: 14,
  body: 14,     // Alias for body text
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  h5: 16,       // Heading 5
  h4: 20,       // Heading 4
  h3: 24,       // Heading 3
  h2: 32,       // Heading 2
  h1: 40,       // Heading 1
  '3xl': 28,
  '4xl': 32,
};

export const FontWeight = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const;

// Shadow definitions for elevation
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
  },
};
