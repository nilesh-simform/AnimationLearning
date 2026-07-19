import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, type ThemeMode } from '../../theme';

/**
 * A StyleSheet object that contains all of the feed screen styles.
 * @param {ThemeMode} theme - The theme to use for the styles.
 * @returns {StyleSheet} A StyleSheet object containing all of the feed screen styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    ...ApplicationStyles(theme),
    navigatorWrapper: {
      bottom: 0,
      left: 0,
      position: 'absolute',
      right: 0,
      top: 0
    },
    safeContent: {
      flex: 1
    },
    screenView: {
      backgroundColor: Colors[theme]?.white
    }
  });

export default styles;
