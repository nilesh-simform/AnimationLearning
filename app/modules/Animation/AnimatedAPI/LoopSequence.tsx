import React, { useEffect } from 'react';
import { Animated, StyleSheet, useAnimatedValue } from 'react-native';

const LoopSequence = () => {
  const oscillation = useAnimatedValue(0);

  const startOscillation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(oscillation, {
          toValue: 280,
          duration: 2000,
          useNativeDriver: false
        }),
        Animated.timing(oscillation, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false
        })
      ]),
      { iterations: 2 }
    ).start();
  };

  useEffect(() => {
    startOscillation();
  }, []);

  // return <Animated.View style={[styles.box, valueXY.getLayout()]}></Animated.View>;
  return (
    <Animated.View
      style={[styles.box, { transform: [{ translateX: oscillation }] }]}
    ></Animated.View>
  );
};

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'red'
  }
});

export default LoopSequence;
