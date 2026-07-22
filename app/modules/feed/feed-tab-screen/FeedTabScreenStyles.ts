import { StyleSheet } from 'react-native';
import { Colors, scale, type ThemeMode } from '../../../theme';

/**
 * A StyleSheet object that contains all of the feed tab screen styles.
 * @param {ThemeMode} theme - The theme to use for the styles.
 * @returns {StyleSheet} A StyleSheet object containing all of the feed tab screen styles.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    contentContainer: {
      flexGrow: 1,
      paddingHorizontal: scale(16),
      paddingBottom: scale(100)
    },
    emptyText: {
      color: Colors[theme]?.gray,
      marginTop: scale(40),
      textAlign: 'center'
    },
    itemContainer: {
      borderBottomColor: Colors[theme]?.gray,
      borderBottomWidth: scale(0.5),
      paddingVertical: scale(14)
    },
    subtitle: {
      color: Colors[theme]?.gray,
      marginTop: scale(4)
    }
  });

export default styles;
