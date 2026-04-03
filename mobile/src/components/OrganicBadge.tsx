import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';

interface OrganicBadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'muted';
  size?: 'small' | 'medium' | 'large';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const OrganicBadge: React.FC<OrganicBadgeProps> = ({
  label,
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
}) => {
  // Background and text colors based on variant
  const getColors = () => {
    switch (variant) {
      case 'primary':
        return { bg: COLORS.primary, text: COLORS.primaryForeground };
      case 'secondary':
        return { bg: COLORS.secondary, text: COLORS.secondaryForeground };
      case 'success':
        return { bg: COLORS.success, text: COLORS.primaryForeground };
      case 'warning':
        return { bg: COLORS.warning, text: COLORS.foreground };
      case 'muted':
        return { bg: COLORS.muted, text: COLORS.mutedForeground };
      default:
        return { bg: COLORS.primary, text: COLORS.primaryForeground };
    }
  };

  // Size-based styling
  const sizeStyles = {
    small: { paddingVertical: 4, paddingHorizontal: 10, fontSize: SIZES.fontTiny },
    medium: { paddingVertical: 6, paddingHorizontal: 14, fontSize: SIZES.fontSmall },
    large: { paddingVertical: 8, paddingHorizontal: 18, fontSize: SIZES.fontMedium },
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bg,
          paddingVertical: sizeStyles[size].paddingVertical,
          paddingHorizontal: sizeStyles[size].paddingHorizontal,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.text,
            fontSize: sizeStyles[size].fontSize,
          },
          textStyle,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: SIZES.radiusFull, // Fully rounded pill
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
