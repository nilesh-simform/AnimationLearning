import { StyleSheet } from 'react-native';
import { ApplicationStyles, Colors, scale, type ThemeMode } from '../../../theme';

/**
 * A StyleSheet object that contains all of the feed header styles.
 * @param {ThemeMode} theme - The theme to use for the styles.
 * @returns {StyleSheet} A StyleSheet object containing all of the feed header styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    ...ApplicationStyles(theme),
    container: {
      backgroundColor: Colors[theme]?.white,
      left: 0,
      paddingHorizontal: scale(16),
      position: 'absolute',
      right: 0,
      top: 0,
      zIndex: 10
    },
    descriptionText: {
      color: Colors[theme]?.gray,
      fontSize: scale(13),
      lineHeight: scale(18)
    },
    greetingRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%'
    },
    greetingText: {
      color: Colors[theme]?.black,
      fontSize: scale(18),
      fontWeight: '600',
      marginBottom: scale(10)
    }
  });

export default styles;
