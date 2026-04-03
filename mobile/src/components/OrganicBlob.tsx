import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { COLORS, ORGANIC_SHAPES } from '../theme';

interface OrganicBlobProps {
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
  size?: number;
  blur?: number;
  opacity?: number;
  shapeIndex?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Organic Design: Amorphous blob shapes for decorative backgrounds
 * Replaces geometric Bauhaus shapes with soft, natural forms
 */
export const OrganicBlob: React.FC<OrganicBlobProps> = ({
  color = 'primary',
  size = 120,
  blur = 0,
  opacity = 0.2,
  shapeIndex = 1,
  style,
}) => {
  // Map color variant to actual color value
  const getColor = () => {
    switch (color) {
      case 'primary': return COLORS.primary;
      case 'secondary': return COLORS.secondary;
      case 'accent': return COLORS.accent;
      case 'muted': return COLORS.muted;
      default: return COLORS.primary;
    }
  };

  // Get organic shape based on index (1-6)
  const getShape = () => {
    const shapes = ['blob1', 'blob2', 'blob3', 'blob4', 'blob5', 'blob6'];
    const shapeKey = shapes[(shapeIndex - 1) % 6] as keyof typeof ORGANIC_SHAPES;
    return ORGANIC_SHAPES[shapeKey];
  };

  return (
    <View
      style={[
        styles.blob,
        getShape(),
        {
          width: size,
          height: size,
          backgroundColor: getColor(),
          opacity: opacity,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    // Natural blur effect would require blur library or image-based approach
    // For now, using opacity to create soft atmospheric effect
  },
});
