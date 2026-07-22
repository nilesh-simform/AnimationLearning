import React, { useCallback, useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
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
 *
 * The reserved collapsibleHeight starts as a fixed estimate (see useFeed) and is corrected here
 * via onLayout to the content's real measured height, so screens with no description, or a much
 * shorter/longer one, still get exactly the right amount of space - no clipping, no dead space.
 * The measured height is tracked in local state (not read from the shared value directly in the
 * render body, which Reanimated doesn't support - shared value mutations don't trigger re-renders
 * and reading `.value` during render is unsafe) purely to size the container's box; the shared
 * value itself is only ever read inside worklets, driving the actual scroll-linked animation.
 * @param {FeedHeaderPropsType} props - the header's text content and right-aligned view.
 * @returns {React.ReactElement} A React element.
 */
export default function FeedHeader({
  username,
  description,
  rightView,
  initialCollapsibleHeight
}: Readonly<FeedHeaderPropsType>): React.ReactElement {
  const { styles } = useTheme(styleSheet);
  const { scrollY, collapsibleHeight, setCollapsibleHeight } = useFeedScrollContext();
  const [measuredHeight, setMeasuredHeight] = useState<number>(initialCollapsibleHeight);

  const handleContentLayout = useCallback(
    (event: LayoutChangeEvent): void => {
      const height = event.nativeEvent.layout.height;
      setMeasuredHeight(height);
      setCollapsibleHeight(height);
    },
    [setCollapsibleHeight]
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: getCollapseTranslateY(scrollY.value, collapsibleHeight.value) }],
    opacity: interpolate(
      scrollY.value,
      [0, collapsibleHeight.value * 0.6],
      [1, 0],
      Extrapolation.CLAMP
    )
  }));

  return (
    <Animated.View style={[styles.container, { height: measuredHeight }, animatedStyle]}>
      <View onLayout={handleContentLayout}>
        <View style={styles.greetingRow}>
          <Text variant="body" style={styles.greetingText}>
            {I18n.t('feed:greeting', { username })}
          </Text>
          {rightView}
        </View>
        <Text variant="body" style={styles.descriptionText} numberOfLines={4}>
          {description}
        </Text>
      </View>
    </Animated.View>
  );
}
