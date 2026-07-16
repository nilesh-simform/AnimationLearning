import React from 'react';
import { Button, StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import { Text } from '../../components';

const KeyframeAnimation = () => {
  const [visible, setVisible] = React.useState(false);

  const enteringAnimation = new Keyframe({
    0: {
      opacity: 0,
      transform: [{ translateY: 50 }, { rotate: '720deg' }, { skewX: '0deg' }, { scale: 0 }]
    },
    50: {
      opacity: 0.5,
      transform: [{ translateY: 25 }, { rotate: '-180deg' }, { skewX: '30deg' }, { scale: 0.5 }],
      easing: Easing.out(Easing.quad)
    },
    100: {
      opacity: 1,
      transform: [{ translateY: 0 }, { rotate: '0deg' }, { skewX: '0deg' }, { scale: 1 }]
    }
  }).duration(1000);

  const exitingAnimation = new Keyframe({
    0: {
      opacity: 1,
      transform: [{ translateY: 0 }, { rotateZ: '0deg' }]
    },
    10: {
      opacity: 1,
      transform: [{ translateY: -25 }, { rotateZ: '0deg' }]
    },
    50: {
      opacity: 0.5,
      transform: [{ translateY: 100 }, { rotateZ: '60deg' }]
    },
    100: {
      opacity: 0,
      transform: [{ translateY: 300 }, { rotateZ: '120deg' }]
    }
  }).duration(1000);

  return (
    <View style={styles.container}>
      <Button title="Toggle View" onPress={() => setVisible(!visible)} />
      {visible && (
        <Animated.View entering={enteringAnimation} exiting={exitingAnimation} style={styles.box}>
          <Text style={styles.text}>Hello</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  box: {
    width: 150,
    height: 150,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold'
  }
});

export default KeyframeAnimation;
