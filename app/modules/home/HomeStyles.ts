import { StyleSheet } from 'react-native';
import { Colors, scale, type ThemeMode } from '../../theme';

/**
 * A StyleSheet object that contains all of the home screen styles.
 * @param {ThemeMode} theme - The theme to use for the styles.
 * @returns {StyleSheet} A StyleSheet object containing all of the home screen styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    feedButton: {
      alignSelf: 'center',
      marginTop: scale(20)
      // paddingHorizontal: scale(24),
      // paddingVertical: scale(10)
    },
    screenView: {
      backgroundColor: Colors[theme]?.white,
      flex: 1
    },
    textView: {
      color: Colors[theme]?.black,
      marginTop: 20,
      textAlign: 'center'
    }
  });

export default styles;
