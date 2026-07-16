import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, {
  BounceIn,
  BounceOut,
  FadeIn,
  FadeOut,
  FlipInEasyX,
  FlipOutEasyX,
  SlideInUp,
  SlideOutUp
} from 'react-native-reanimated';
import { Text } from '../../components';

const EnterExitAnimation = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Animated.View style={[styles.box]} entering={FadeIn} exiting={FadeOut}>
        <Text style={styles.text}>Fade Animation</Text>
      </Animated.View>
      <Animated.View style={[styles.box]} entering={BounceIn} exiting={BounceOut}>
        <Text style={styles.text}>Bounce Animation</Text>
      </Animated.View>
      <Animated.View style={[styles.box]} entering={SlideInUp} exiting={SlideOutUp}>
        <Text style={styles.text}>Slide Animation</Text>
      </Animated.View>
      <Animated.View style={[styles.box]} entering={FlipInEasyX} exiting={FlipOutEasyX}>
        <Text style={styles.text}>Flip Animation</Text>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 10
  },
  box: {
    height: 100,
    width: 100,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});

export default EnterExitAnimation;
