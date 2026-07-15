import React from 'react';
import { LayoutAnimation, TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { Text } from '../../../components';

const LayoutAnimationExample = () => {
  const [expanded, setExpanded] = React.useState(false);

  const toggleExpanded = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleExpanded}>
        <Text>Expand</Text>
      </TouchableOpacity>
      {expanded && <Text>Lorem Ipsum Text and more content</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
export default LayoutAnimationExample;
