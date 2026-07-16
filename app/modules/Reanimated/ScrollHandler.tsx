import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import { Text } from '../../components';

const HEADER_HEIGHT = 100;

const ScrollHandler = () => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const scrollY = event.contentOffset.y;
      translateY.value = withSpring(scrollY > HEADER_HEIGHT ? -HEADER_HEIGHT : 0);
      opacity.value = interpolate(scrollY, [0, HEADER_HEIGHT / 2], [1, 0], 'clamp');
    }
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.header, { transform: [{ translateY }], opacity }]}>
        <Text style={styles.headerText}>Collapsible Header</Text>
      </Animated.View>
      <Animated.ScrollView
        style={styles.content}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        {Array.from({ length: 30 }, (_, index) => (
          <Text key={index} style={styles.text}>
            Item {index + 1}
          </Text>
        ))}
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    height: HEADER_HEIGHT,
    width: '100%',
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,
    right: 0
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },
  content: {
    padding: 16
  },
  text: {
    fontSize: 18,
    marginVertical: 10
  },
  scrollContent: {
    paddingTop: HEADER_HEIGHT + 10
  }
});

export default ScrollHandler;
