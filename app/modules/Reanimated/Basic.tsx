import React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';

const ReanimatedBasic = () => {
  const width = useSharedValue(100);

  const increaseWidth = () => {
    width.value = withTiming(width.value + 50, {
      duration: 1000
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, { width: width }]} />
      <Button title="Increase Width" onPress={increaseWidth} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  box: {
    height: 100,
    backgroundColor: 'blue'
  }
});

export default ReanimatedBasic;
