import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, StyleProp } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../theme';
import { BauhausShape, ShapeType, BauhausColor } from './BauhausShape';

interface BauhausCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accentColor?: BauhausColor;
  accentShape?: ShapeType;
  pattern?: 'dots' | 'grid' | 'none';
}

export const BauhausCard: React.FC<BauhausCardProps> = ({
  children,
  style,
  onPress,
  accentColor = 'red',
  accentShape = 'square',
  pattern = 'none',
}) => {
  const Container = (onPress ? TouchableOpacity : View) as any;

  return (
    <View style={[styles.shadowWrapper, style]}>
      <Container 
        style={[styles.container, onPress ? styles.pressable : null]} 
        onPress={onPress}
        activeOpacity={0.9}
      >
        {/* Corner Decoration */}
        <BauhausShape 
          type={accentShape} 
          color={accentColor} 
          size={16} 
          style={styles.decoration} 
        />
        
        {/* Card Content */}
        <View style={styles.content}>
          {children}
        </View>
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  shadowWrapper: {
    ...SHADOWS.large,
    backgroundColor: 'transparent',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderWidth: SIZES.border,
    borderColor: COLORS.border,
    padding: SIZES.padding,
    overflow: 'hidden',
    position: 'relative',
  },
  pressable: {
    // Buttons will have extra press logic in BauhausButton, 
    // but here we just ensure basic interactivity if needed
  },
  content: {
    zIndex: 1,
  },
  decoration: {
    position: 'absolute',
    top: -SIZES.border,
    right: -SIZES.border,
    zIndex: 2,
    borderWidth: SIZES.border,
    borderColor: COLORS.border,
  },
});
