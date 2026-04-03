// Organic/Natural Design System - Warm, Earthy, Wabi-Sabi Aesthetic

// Colors
export const COLORS = {
  // Organic Primary Palette - Earth Tones
  background: '#FDFCF8',        // Rice Paper (Off-white with warmth)
  foreground: '#2C2C24',        // Deep Loam / Charcoal

  primary: '#5D7052',           // Moss Green (main actions)
  primaryForeground: '#F3F4F1', // Pale Mist

  secondary: '#C18C5D',         // Terracotta / Clay (warm accents)
  secondaryForeground: '#FFFFFF',

  accent: '#E6DCCD',            // Sand / Beige (subtle highlights)
  accentForeground: '#4A4A40',  // Bark

  muted: '#F0EBE5',             // Stone (backgrounds)
  mutedForeground: '#78786C',   // Dried Grass (secondary text)

  border: '#DED8CF',            // Raw Timber (soft borders)

  // Semantic Colors (Earth-toned)
  success: '#5D7052',           // Moss Green
  warning: '#C18C5D',           // Terracotta
  danger: '#A85448',            // Burnt Sienna

  // Legacy support
  white: '#FFFFFF',
  black: '#2C2C24',
};

// Sizes
export const SIZES = {
  // Organic Radii - Varied and Natural
  radiusSmall: 12,
  radiusMedium: 16,
  radiusLarge: 24,
  radiusFull: 999,              // For pills

  // Organic Spacing
  padding: 20,
  paddingSmall: 12,
  paddingLarge: 28,
  margin: 16,
  marginSmall: 8,
  marginLarge: 24,

  border: 1.5,                  // Soft, subtle borders

  // Typography Scale - Gentle and Warm
  fontHuge: 48,
  fontDisplay: 36,
  fontTitle: 28,
  fontLarge: 20,
  fontMedium: 16,
  fontSmall: 14,
  fontTiny: 12,
};

// Shadows
export const SHADOWS = {
  soft: {
    shadowColor: '#5D7052',     // Moss tinted
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  medium: {
    shadowColor: '#5D7052',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  float: {
    shadowColor: '#C18C5D',     // Clay tinted
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
};

// Typography
export const TYPOGRAPHY = {
  fontFamily: 'Nunito_400Regular',        // Rounded, warm body text
  fontFamilyBold: 'Nunito_700Bold',       // Bold weights
  fontFamilyHeading: 'Quicksand_600SemiBold', // Soft, characterful headings
};

// Organic Border Radius Variations for Cards
export const ORGANIC_SHAPES = {
  blob1: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 48,
    borderBottomRightRadius: 32,
    borderBottomLeftRadius: 48,
  },
  blob2: {
    borderTopLeftRadius: 40,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 40,
    borderBottomLeftRadius: 24,
  },
  blob3: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 56,
    borderBottomRightRadius: 28,
    borderBottomLeftRadius: 36,
  },
  blob4: {
    borderTopLeftRadius: 48,
    borderTopRightRadius: 32,
    borderBottomRightRadius: 48,
    borderBottomLeftRadius: 32,
  },
  blob5: {
    borderTopLeftRadius: 36,
    borderTopRightRadius: 28,
    borderBottomRightRadius: 52,
    borderBottomLeftRadius: 28,
  },
  blob6: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 44,
    borderBottomRightRadius: 24,
    borderBottomLeftRadius: 44,
  },
};
