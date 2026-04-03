import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../theme';

interface BauhausPatternProps {
  type?: 'dots' | 'grid';
  opacity?: number;
}

const { width, height } = Dimensions.get('window');

export const BauhausPattern: React.FC<BauhausPatternProps> = ({ 
  type = 'dots',
  opacity = 0.1 
}) => {
  // We simulate dot grid using repeated small views or a single SVG-like pattern logic.
  // For React Native, a simple way is to use a grid of tiny views or just a very small overlay.
  // Here we use a CSS-like dot simulation for performance.
  
  return (
    <View style={[styles.container, { opacity }]} pointerEvents="none">
      {type === 'dots' && (
        <View style={styles.dotGrid}>
          {/* We use a large container with repeated dots */}
          {[...Array(20)].map((_, i) => (
            <View key={i} style={styles.row}>
              {[...Array(10)].map((_, j) => (
                <View key={j} style={styles.dot} />
              ))}
            </View>
          ))}
        </View>
      )}
      {type === 'grid' && (
        <View style={styles.lineGrid}>
           {[...Array(15)].map((_, i) => (
            <View key={i} style={styles.horizontalLine} />
          ))}
          {[...Array(10)].map((_, i) => (
            <View key={i} style={styles.verticalLine} />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
    overflow: 'hidden',
  },
  dotGrid: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dot: {
    width: 2,
    height: 2,
    backgroundColor: COLORS.foreground,
    borderRadius: 1,
  },
  lineGrid: {
    flex: 1,
    justifyContent: 'space-between',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.foreground,
  },
  verticalLine: {
    position: 'absolute',
    height: '100%',
    width: 1,
    backgroundColor: COLORS.foreground,
  },
});
