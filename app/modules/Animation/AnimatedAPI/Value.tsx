import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, useAnimatedValue } from 'react-native';

const Value = () => {
  const position = useAnimatedValue(0);
  // const position = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.timing(position, {
      toValue: 280,
      duration: 2000,
      useNativeDriver: false
    }).start(() => {
      Animated.timing(position, {
        toValue: 0,
        duration: 3000,
        useNativeDriver: false
      }).start();
    });
  };

  useEffect(() => {
    startAnimation();
  }, []);

  return <Animated.View style={[styles.box, { marginLeft: position }]}></Animated.View>;
};

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red'
  }
});

export default Value;
