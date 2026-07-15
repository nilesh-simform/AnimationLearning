import React from 'react';
import { Animated, StyleSheet, TouchableOpacity, useAnimatedValue, View } from 'react-native';
import { Text } from '../../../components';

const AnimatedTouchableComponent = Animated.createAnimatedComponent(TouchableOpacity);

const CustomAnimatedComponent = () => {
  const scaleValue = useAnimatedValue(1);

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.8,
      useNativeDriver: true
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true
    }).start();
  };

  return (
    <View style={styles.container}>
      <AnimatedTouchableComponent
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{ transform: [{ scale: scaleValue }] }}
      >
        <View style={styles.box}>
          <Text style={styles.text}>Press Me</Text>
        </View>
      </AnimatedTouchableComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  box: {
    width: 100,
    height: 100,
    borderRadius: 10,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    color: 'white',
    fontWeight: 'bold'
  }
});

export default CustomAnimatedComponent;
