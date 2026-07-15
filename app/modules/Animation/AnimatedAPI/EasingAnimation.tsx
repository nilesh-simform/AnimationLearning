import React from 'react';
import { Animated, Button, Easing, StyleSheet, useAnimatedValue, View } from 'react-native';

const EasingAnimation = () => {
  const animatedValue = useAnimatedValue(0);

  const startAnimation = (easingFunction: (value: number) => number) => {
    animatedValue.setValue(0);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
      easing: easingFunction
    }).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            transform: [
              {
                translateX: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 100]
                })
              }
            ]
          }
        ]}
      ></Animated.View>
      <Button title="stop0" onPress={() => startAnimation(Easing.step0)} />
      <Button title="stop1" onPress={() => startAnimation(Easing.step1)} />
      <Button title="linear" onPress={() => startAnimation(Easing.linear)} />
      <Button title="ease" onPress={() => startAnimation(Easing.ease)} />
      <Button title="quad" onPress={() => startAnimation(Easing.quad)} />
      <Button title="cubic" onPress={() => startAnimation(Easing.cubic)} />
      <Button title="sin" onPress={() => startAnimation(Easing.sin)} />
      <Button title="circle" onPress={() => startAnimation(Easing.circle)} />
      <Button title="exp" onPress={() => startAnimation(Easing.exp)} />
      <Button title="bounce" onPress={() => startAnimation(Easing.bounce)} />
      <Button title="back" onPress={() => startAnimation(Easing.back(2))} />
      <Button title="elastic" onPress={() => startAnimation(Easing.elastic(2))} />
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
    width: 50,
    height: 50,
    backgroundColor: 'red'
  }
});

export default EasingAnimation;
