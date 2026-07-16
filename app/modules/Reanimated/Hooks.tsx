import React from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

const AnimatedView = Animated.createAnimatedComponent(View);
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const HooksExamples = () => {
  const progress = useSharedValue(0);
  const animatedRef = useAnimatedRef();

  const borderRadius = useDerivedValue(() => {
    return withTiming(progress.value * 200, { duration: 1000 });
  });

  const increaseWidth = () => {
    progress.value = withRepeat(withTiming(progress.value + 1, { duration: 1000 }), -1, true);
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      borderRadius: borderRadius.value
    };
  });

  const animatedProps = useAnimatedProps(() => {
    return {
      text: `${progress.value.toFixed(2)}`,
      defaultValue: `${progress.value.toFixed(2)}`
    };
  });

  return (
    <View style={styles.container}>
      <AnimatedView style={[styles.box, animatedStyle]} />
      <AnimatedTextInput
        ref={animatedRef}
        style={styles.input}
        editable={false}
        underlineColorAndroid="transparent"
        animatedProps={animatedProps}
      />
      <Button title="Increase Width" onPress={increaseWidth} />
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
    height: 100,
    width: 100,
    backgroundColor: 'blue'
  },
  input: {
    marginTop: 20,
    height: 40,
    width: 100,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: 'grey'
  }
});

export default HooksExamples;
