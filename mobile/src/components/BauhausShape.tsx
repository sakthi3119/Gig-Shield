import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { COLORS } from '../theme';

export type ShapeType = 'circle' | 'square' | 'triangle';
export type BauhausColor = 'red' | 'blue' | 'yellow' | 'black' | 'white';

interface BauhausShapeProps {
  type: ShapeType;
  color?: BauhausColor;
  size?: number;
  rotation?: number;
  style?: StyleProp<ViewStyle>;
}

const COLOR_MAP = {
  red: COLORS.primary,
  blue: COLORS.secondary,
  yellow: COLORS.accent,
  black: COLORS.foreground,
  white: COLORS.white,
};

export const BauhausShape: React.FC<BauhausShapeProps> = ({
  type,
  color = 'red',
  size = 40,
  rotation = 0,
  style,
}) => {
  const backgroundColor = COLOR_MAP[color];

  if (type === 'triangle') {
    return (
      <View
        style={[
          styles.triangle,
          {
            borderBottomColor: backgroundColor,
            borderLeftWidth: size / 2,
            borderRightWidth: size / 2,
            borderBottomWidth: size,
            transform: [{ rotate: `${rotation}deg` }],
          },
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.base,
        {
          width: size,
          height: size,
          backgroundColor,
          borderRadius: type === 'circle' ? size : 0,
          transform: [{ rotate: `${rotation}deg` }],
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    // No extra styles needed for square/circle as they are controlled by props
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
});
