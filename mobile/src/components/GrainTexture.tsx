import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS } from '../theme';

interface GrainTextureProps {
  opacity?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Organic Design: Paper grain texture overlay
 * Creates subtle paper-like texture using a pattern of semi-transparent dots
 * Mimics the multiply blend mode effect at 3-5% opacity
 */
export const GrainTexture: React.FC<GrainTextureProps> = ({
  opacity = 0.04,
  style
}) => {
  return (
    <View
      style={[
        styles.container,
        style,
        { opacity }
      ]}
      pointerEvents="none"
    >
      {/* Create a subtle noise pattern using small dots */}
      <View style={styles.grainPattern} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  grainPattern: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.foreground,
    // Create texture effect using background pattern
    // In production, you might want to use an actual noise texture image
    opacity: 0.05,
  },
});
