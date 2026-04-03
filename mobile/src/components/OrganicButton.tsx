import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
  StyleProp
} from 'react-native';
import { COLORS, SIZES, SHADOWS, TYPOGRAPHY } from '../theme';

interface OrganicButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}

export const OrganicButton: React.FC<OrganicButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.96,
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
    if (disabled) return;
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

  // Determine background color based on variant
  const getBgColor = () => {
    if (variant === 'primary') return COLORS.primary;
    if (variant === 'secondary') return COLORS.secondary;
    if (variant === 'outline') return 'transparent';
    if (variant === 'ghost') return 'transparent';
    return COLORS.primary;
  };

  // Determine text color based on variant
  const getTextColor = () => {
    if (variant === 'primary') return COLORS.primaryForeground;
    if (variant === 'secondary') return COLORS.secondaryForeground;
    if (variant === 'outline') return COLORS.primary;
    if (variant === 'ghost') return COLORS.primary;
    return COLORS.primaryForeground;
  };

  // Determine border color for outline variant
  const getBorderColor = () => {
    if (variant === 'outline') return COLORS.secondary;
    return 'transparent';
  };

  // Size-based styling
  const sizeStyles = {
    small: { paddingVertical: 10, paddingHorizontal: 20, fontSize: SIZES.fontSmall },
    medium: { paddingVertical: 14, paddingHorizontal: 28, fontSize: SIZES.fontMedium },
    large: { paddingVertical: 18, paddingHorizontal: 36, fontSize: SIZES.fontLarge },
  };

  return (
    <Animated.View
      style={[
        variant !== 'ghost' && SHADOWS.soft,
        {
          transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={1}
        style={[
          styles.container,
          {
            backgroundColor: getBgColor(),
            borderColor: getBorderColor(),
            borderWidth: variant === 'outline' ? 2 : 0,
            paddingVertical: sizeStyles[size].paddingVertical,
            paddingHorizontal: sizeStyles[size].paddingHorizontal,
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: getTextColor(),
              fontSize: sizeStyles[size].fontSize,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: SIZES.radiusFull, // Fully rounded pill shape
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
