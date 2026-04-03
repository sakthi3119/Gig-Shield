import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  StyleProp,
  Animated
} from 'react-native';
import { COLORS, SIZES, SHADOWS, ORGANIC_SHAPES } from '../theme';
import { GrainTexture } from './GrainTexture';

interface OrganicCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'default' | 'muted' | 'accent';
  shapeVariant?: 'blob1' | 'blob2' | 'blob3' | 'blob4' | 'blob5' | 'blob6' | 'rounded';
  withTexture?: boolean;
  shadow?: 'soft' | 'medium' | 'float';
}

export const OrganicCard: React.FC<OrganicCardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
  shapeVariant = 'blob1',
  withTexture = true,
  shadow = 'soft',
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    if (!onPress) return;
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.98,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 2,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (!onPress) return;
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Background color based on variant
  const getBgColor = () => {
    if (variant === 'muted') return COLORS.muted;
    if (variant === 'accent') return COLORS.accent;
    return '#FEFEFA'; // Slightly warmer white
  };

  // Border radius based on shape variant
  const getShapeStyle = () => {
    if (shapeVariant === 'rounded') {
      return { borderRadius: SIZES.radiusLarge };
    }
    return ORGANIC_SHAPES[shapeVariant];
  };

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Animated.View
      style={[
        SHADOWS[shadow],
        {
          transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
        },
        style,
      ]}
    >
      <Container
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[
          styles.container,
          getShapeStyle(),
          {
            backgroundColor: getBgColor(),
          },
        ]}
      >
        {/* Paper grain texture overlay */}
        {withTexture && <GrainTexture opacity={0.03} />}

        {/* Card Content */}
        <View style={styles.content}>
          {children}
        </View>
      </Container>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: SIZES.border,
    borderColor: COLORS.border,
    padding: SIZES.padding,
    overflow: 'hidden',
    position: 'relative',
  },
  content: {
    zIndex: 1,
  },
});
