import React, { useEffect } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, View } from 'react-native';

const AnimTypes = () => {
  const springValue = useAnimatedValue(0);
  const decayValue = useAnimatedValue(0);
  const timingValue = useAnimatedValue(0);

  const startDecayAnimation = () => {
    Animated.decay(decayValue, {
      velocity: 1,
      deceleration: 0.997,
      useNativeDriver: true
    }).start();
  };

  const startSpringAnimation = () => {
    Animated.spring(springValue, {
      toValue: 100,
      friction: 2,
      tension: 40,
      useNativeDriver: true
    }).start();
  };

  const startTimingAnimation = () => {
    Animated.timing(timingValue, {
      toValue: 100,
      duration: 2000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true
    }).start();
  };

  useEffect(() => {
    startDecayAnimation();
    startSpringAnimation();
    startTimingAnimation();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.box1, { transform: [{ translateX: decayValue }] }]}
      ></Animated.View>
      <Animated.View
        style={[styles.box2, { transform: [{ translateX: springValue }] }]}
      ></Animated.View>
      <Animated.View
        style={[styles.box3, { transform: [{ translateX: timingValue }] }]}
      ></Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20
  },
  box1: {
    width: 100,
    height: 100,
    backgroundColor: 'orange'
  },
  box2: {
    width: 100,
    height: 100,
    backgroundColor: 'gray'
  },
  box3: {
    width: 100,
    height: 100,
    backgroundColor: 'green'
  }
});

export default AnimTypes;
