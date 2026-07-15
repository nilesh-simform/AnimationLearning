import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

const ValueXY = () => {
  const valueXY = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  const startAnimation = () => {
    Animated.timing(valueXY, {
      toValue: { x: 280, y: 280 },
      duration: 2000,
      useNativeDriver: false
    }).start(() => {
      Animated.timing(valueXY, {
        toValue: { x: 0, y: 0 },
        duration: 3000,
        useNativeDriver: false
      }).start();
    });
  };

  useEffect(() => {
    startAnimation();
  }, []);

  // return <Animated.View style={[styles.box, valueXY.getLayout()]}></Animated.View>;
  return (
    <Animated.View
      style={[styles.box, { transform: valueXY.getTranslateTransform() }]}
    ></Animated.View>
  );
};

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red'
  }
});

export default ValueXY;
