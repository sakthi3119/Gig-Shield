# 🌿 Organic Design System - Quick Reference

## Color Palette
```javascript
primary: '#5D7052',        // Moss Green (main actions)
secondary: '#C18C5D',      // Terracotta (warm accents)
accent: '#E6DCCD',         // Sand/Beige (highlights)
background: '#FDFCF8',     // Rice Paper
foreground: '#2C2C24',     // Deep Loam
muted: '#F0EBE5',          // Stone
border: '#DED8CF',         // Raw Timber
```

## Component API

### OrganicButton
```tsx
<OrganicButton
  title="Button Text"
  onPress={() => {}}
  variant="primary" | "secondary" | "outline" | "ghost"
  size="small" | "medium" | "large"
/>
```

### OrganicCard
```tsx
<OrganicCard
  shapeVariant="blob1" | "blob2" | ... | "blob6" | "rounded"
  variant="default" | "muted" | "accent"
  shadow="soft" | "medium" | "float"
  withTexture={true}
  onPress={() => {}}  // Optional
>
  {children}
</OrganicCard>
```

### OrganicBadge
```tsx
<OrganicBadge
  label="Status"
  variant="primary" | "secondary" | "success" | "warning" | "muted"
  size="small" | "medium" | "large"
/>
```

### OrganicBlob (Decorative)
```tsx
<OrganicBlob
  color="primary" | "secondary" | "accent" | "muted"
  size={120}
  opacity={0.15}
  shapeIndex={1-6}
  style={{ position: 'absolute', top: -40, right: -30 }}
/>
```

### GrainTexture (Background overlay)
```tsx
<GrainTexture opacity={0.03} />
// Place at top of screen container
```

## Typography
```javascript
fontFamily: 'Nunito_400Regular',           // Body text
fontFamilyBold: 'Nunito_700Bold',          // Bold text
fontFamilyHeading: 'Quicksand_600SemiBold', // Headings

// Sizes
fontHuge: 48
fontDisplay: 36
fontTitle: 28
fontLarge: 20
fontMedium: 16
fontSmall: 14
fontTiny: 12
```

## Shadows
```javascript
SHADOWS.soft    // Subtle lift
SHADOWS.medium  // Standard elevation
SHADOWS.float   // Prominent float effect
```

## Organic Shapes (Border Radius)
```javascript
ORGANIC_SHAPES.blob1  // Asymmetric organic corners
ORGANIC_SHAPES.blob2  // Different variation
// ... blob3 through blob6 for variety
```

## Design Principles
✅ Use natural casing (not ALL CAPS)
✅ Warm, welcoming language
✅ Soft curves and organic shapes
✅ Generous whitespace
✅ Paper texture overlays
✅ Gentle animations (300-500ms)
✅ Colored shadow tints

❌ No sharp 90° angles
❌ No hard shadows
❌ No industrial/command language
❌ No pure black borders
❌ No aggressive typography
