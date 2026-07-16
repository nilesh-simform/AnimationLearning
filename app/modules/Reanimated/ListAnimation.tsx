import React from 'react';
import { Button, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { Text } from '../../components';

const ListAnimation = () => {
  const [data, setData] = React.useState([
    { id: '1', value: 'Item1' },
    {
      id: '2',
      value: 'Item2'
    },
    { id: '3', value: 'Item3' }
  ]);

  const generateRandomItem = () => {
    const id = Math.floor(Math.random() * 1000).toString();
    return { id, value: `Item${id}` };
  };

  const addItem = () => {
    const newItem = generateRandomItem();
    setData([...data, newItem]);
  };

  const removeItem = (id: string) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 10 }}
        itemLayoutAnimation={LinearTransition}
        renderItem={({ item }) => (
          <Animated.View entering={FadeIn} key={item.id}>
            <TouchableOpacity style={styles.box} onPress={() => removeItem(item.id)}>
              <Text style={styles.text}>{item.value}</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
        ListHeaderComponent={<Button title="Add Item" onPress={addItem} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10
  },
  box: {
    height: 50,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    color: 'white',
    fontSize: 16
  }
});

export default ListAnimation;
