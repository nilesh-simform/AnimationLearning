import React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withClamp,
  withDecay,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';

const Methods = () => {
  const translateX = useSharedValue(0);

  const animateWithSpring = () => {
    translateX.value = withSpring(translateX.value + 50, {
      duration: 1000
    });
  };

  const animateWithTiming = () => {
    translateX.value = withTiming(translateX.value + 50, {
      duration: 1000
    });
  };

  const animateWithDecay = () => {
    translateX.value = withDecay({
      velocity: 100,
      deceleration: 0.998
    });
  };

  const animateWithRepeat = () => {
    translateX.value = withRepeat(withTiming(translateX.value + 50, { duration: 1000 }), 3, true);
  };

  const animateWithDelay = () => {
    translateX.value = withDelay(1000, withTiming(translateX.value + 50, { duration: 1000 }));
  };

  const animateWithClamp = () => {
    translateX.value = withClamp({ min: 50, max: 300 }, withSpring(translateX.value + 50));
  };

  const animateWithSequence = () => {
    translateX.value = withSequence(
      withTiming(translateX.value + 50, { duration: 1000 }),
      withSpring(translateX.value + 100, { duration: 1000 })
    );
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }]
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyle]} />
      <Button title="Animate With Spring" onPress={animateWithSpring} />
      <Button title="Animate With Timing" onPress={animateWithTiming} />
      <Button title="Animate With Decay" onPress={animateWithDecay} />
      <Button title="Animate With Repeat" onPress={animateWithRepeat} />
      <Button title="Animate With Delay" onPress={animateWithDelay} />
      <Button title="Animate With Clamp" onPress={animateWithClamp} />
      <Button title="Animate With Sequence" onPress={animateWithSequence} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  box: {
    height: 100,
    width: 100,
    backgroundColor: 'blue'
  }
});

export default Methods;
