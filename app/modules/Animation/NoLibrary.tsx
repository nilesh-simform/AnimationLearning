import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

const NoLibrary = () => {
  const [position, setPosition] = React.useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => (prev < 280 ? prev + 5 : 0));
    }, 50);
    return () => clearInterval(interval);
  }, []);
  return <View style={[styles.box, { marginLeft: position }]}></View>;
};

const styles = StyleSheet.create({
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red'
  }
});

export default NoLibrary;
