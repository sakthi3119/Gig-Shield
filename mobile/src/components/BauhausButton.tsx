import React from 'react';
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

interface BauhausButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'red' | 'blue' | 'yellow' | 'outline';
  shape?: 'square' | 'pill';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}

export const BauhausButton: React.FC<BauhausButtonProps> = ({
  title,
  onPress,
  variant = 'red',
  shape = 'square',
  style,
  textStyle,
  disabled = false,
}) => {
  const animatedValue = new Animated.Value(0);

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(animatedValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.spring(animatedValue, {
      toValue: 0,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const translateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 4],
  });

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 4],
  });

  const btnBgColor = 
    variant === 'red' ? COLORS.primary :
    variant === 'blue' ? COLORS.secondary :
    variant === 'yellow' ? COLORS.accent :
    '#FFFFFF';

  const textColor = 
    variant === 'yellow' || variant === 'outline' ? COLORS.foreground : '#FFFFFF';

  return (
    <Animated.View style={[
      styles.shadow,
      {
        transform: [{ translateX }, { translateY }],
        borderRadius: shape === 'pill' ? 999 : 0,
        opacity: disabled ? 0.4 : 1,
      },
      style
    ]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={1}
        style={[
          styles.container,
          {
            backgroundColor: btnBgColor,
            borderRadius: shape === 'pill' ? 999 : 0,
          }
        ]}
      >
        <Text style={[
          styles.text,
          { color: textColor },
          textStyle
        ]}>
          {title.toUpperCase()}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  shadow: {
    backgroundColor: COLORS.border,
    paddingBottom: 4,
    paddingRight: 4,
  },
  container: {
    borderWidth: 2,
    borderColor: COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    // Compensation for the shadow container
    marginTop: -4,
    marginLeft: -4,
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    fontSize: 12,
    letterSpacing: 2,
  },
});
