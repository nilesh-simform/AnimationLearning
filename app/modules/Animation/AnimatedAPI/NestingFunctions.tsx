import React, { useEffect } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, View } from 'react-native';

const NestingFunctions = () => {
  const animatedValue1 = useAnimatedValue(0);
  const animatedValue2 = useAnimatedValue(0);

  useEffect(() => {
    const animationSequence = Animated.sequence([
      Animated.timing(animatedValue1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      }),
      Animated.timing(animatedValue2, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      })
    ]);
    // animationSequence.start();

    const parallelAnimation = Animated.parallel([
      Animated.timing(animatedValue1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      }),
      Animated.timing(animatedValue2, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      })
    ]);
    // parallelAnimation.start();

    const staggerAnimation = Animated.stagger(2000, [
      Animated.timing(animatedValue1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      }),
      Animated.timing(animatedValue2, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      })
    ]);
    // staggerAnimation.start();

    const loopAnimation = Animated.loop(
      Animated.timing(animatedValue1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      }),
      { iterations: 5 }
    );
    // loopAnimation.start();

    const delayAnimation = Animated.sequence([
      Animated.delay(1000),
      Animated.timing(animatedValue1, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      })
    ]);
    delayAnimation.start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, { opacity: animatedValue1 }]}></Animated.View>
      <Animated.View
        style={[
          styles.box,
          {
            backgroundColor: 'blue',
            opacity: animatedValue2
          }
        ]}
      ></Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20
  },
  box: {
    width: 80,
    height: 80,
    backgroundColor: 'red'
  }
});

export default NestingFunctions;
