import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

interface BauhausBadgeProps {
  label: string;
  variant?: 'red' | 'blue' | 'yellow' | 'black';
  shape?: 'circle' | 'square';
}

export const BauhausBadge: React.FC<BauhausBadgeProps> = ({
  label,
  variant = 'yellow',
  shape = 'square',
}) => {
  const bgColor = 
    variant === 'red' ? COLORS.primary :
    variant === 'blue' ? COLORS.secondary :
    variant === 'yellow' ? COLORS.accent :
    COLORS.foreground;

  const textColor = (variant === 'yellow') ? COLORS.foreground : '#FFFFFF';

  return (
    <View style={[
      styles.container,
      { 
        backgroundColor: bgColor,
        borderRadius: shape === 'circle' ? 999 : 0,
      }
    ]}>
      <Text style={[
        styles.text,
        { color: textColor }
      ]}>
        {label.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    fontSize: 10,
    letterSpacing: 1.5,
  },
});
