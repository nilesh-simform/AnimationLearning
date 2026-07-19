import React from 'react';
import { View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { Text } from '../../../components';
import { useTheme } from '../../../hooks';
import { I18n } from '../../../translations';
import { getCollapseTranslateY, useFeedScrollContext } from '../FeedScrollContext';
import styleSheet from './FeedHeaderStyles';
import type { FeedHeaderPropsType } from './FeedHeaderTypes';

/**
 * The collapsible Feed header: left-aligned "Hello, {username}" + right-aligned custom view,
 * with a short description below. Slides up and fades out as the user scrolls down, and slides
 * back in as they scroll up - driven by the shared scrollY value from FeedScrollContext. Rendered
 * inside FeedScreen's status-bar-safe wrapper, so its own coordinates start right below the notch.
 * @param {FeedHeaderPropsType} props - the header's text content and right-aligned view.
 * @returns {React.ReactElement} A React element.
 */
export default function FeedHeader({
  username,
  description,
  rightView
}: Readonly<FeedHeaderPropsType>): React.ReactElement {
  const { styles } = useTheme(styleSheet);
  const { scrollY, collapsibleHeight } = useFeedScrollContext();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: getCollapseTranslateY(scrollY.value, collapsibleHeight) }],
    opacity: interpolate(scrollY.value, [0, collapsibleHeight * 0.6], [1, 0], Extrapolation.CLAMP)
  }));

  return (
    <Animated.View style={[styles.container, { height: collapsibleHeight }, animatedStyle]}>
      <View style={styles.greetingRow}>
        <Text variant="body" style={styles.greetingText}>
          {I18n.t('feed:greeting', { username })}
        </Text>
        {rightView}
      </View>
      <Text variant="body" style={styles.descriptionText} numberOfLines={4}>
        {description}
      </Text>
    </Animated.View>
  );
}
