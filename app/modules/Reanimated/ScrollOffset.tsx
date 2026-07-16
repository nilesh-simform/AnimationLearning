import React from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedRef,
  useDerivedValue,
  useScrollOffset
} from 'react-native-reanimated';
import { Text } from '../../components';

const ScrollOffsetExample = () => {
  const animatedRef = useAnimatedRef();

  const offset = useScrollOffset(animatedRef);

  const text = useDerivedValue(() => {
    return `Scroll Offset: ${offset.value.toFixed(2)}`;
  });

  const [isScrollHorizontal, setIsScrollHorizontal] = React.useState(false);

  return (
    <View style={styles.container}>
      <AnimatedText text={text} />
      <View style={[styles.content]}>
        <Animated.ScrollView
          scrollEventThrottle={16}
          contentContainerStyle={styles.scrollContent}
          horizontal={isScrollHorizontal}
          ref={animatedRef}
        >
          {Array.from({ length: 10 }, (_, index) => (
            <View style={styles.itemContainer}>
              <Text key={index} style={styles.text}>
                Item {index + 1}
              </Text>
            </View>
          ))}
        </Animated.ScrollView>
      </View>
      <Button
        title={`Scroll ${isScrollHorizontal ? 'Vertical' : 'Horizontal'}`}
        onPress={() => setIsScrollHorizontal(!isScrollHorizontal)}
      />
    </View>
  );
};

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

Animated.addWhitelistedNativeProps({
  text: true,
  defaultValue: true
});

function AnimatedText({ text, ...props }: { text: any; defaultValue?: string }) {
  const animatedProps = useAnimatedProps(() => {
    return {
      text: text.value,
      defaultValue: text.value
    };
  });

  return (
    <AnimatedTextInput editable={false} {...props} value={text} animatedProps={animatedProps} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },
  content: {
    padding: 16,
    height: 250,
    width: 250,
    borderWidth: 1
  },
  text: {
    fontSize: 18,
    marginVertical: 10
  },
  scrollContent: {
    alignItems: 'center'
  },
  itemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightblue',
    margin: 10,
    padding: 20,
    borderRadius: 10
  }
});

export default ScrollOffsetExample;
