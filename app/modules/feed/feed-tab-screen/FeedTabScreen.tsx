import { useIsFocused, useRoute, type RouteProp } from '@react-navigation/core';
import React, { useCallback, useEffect } from 'react';
import { RefreshControl, View } from 'react-native';
import Animated, { useAnimatedScrollHandler } from 'react-native-reanimated';
import { Text } from '../../../components';
import { Strings, type FEED_TAB_ROUTES } from '../../../constants';
import { useTheme } from '../../../hooks';
import { useFeedScrollContext } from '../FeedScrollContext';
import styleSheet from './FeedTabScreenStyles';
import useFeedTabScreen from './useFeedTabScreen';
import type { FeedItem } from '../../../types';
import type { FeedTabParamList } from '../FeedTypes';

/**
 * A single Feed tab's paginated list. Reports its own scroll offset into the shared
 * FeedScrollContext so the collapsible header/tab-bar animation tracks whichever tab is
 * currently focused, and resumes correctly when switching between tabs.
 * @returns {React.ReactElement} A React element.
 */
export default function FeedTabScreen(): React.ReactElement {
  const { styles } = useTheme(styleSheet);
  const route = useRoute<RouteProp<FeedTabParamList, FEED_TAB_ROUTES>>();
  const routeKey = route.name as FEED_TAB_ROUTES;
  const isFocused = useIsFocused();
  const { onTabScroll, setFocusedTab } = useFeedScrollContext();
  const { items, isRefreshing, onEndReached, onRefresh } = useFeedTabScreen(routeKey);

  useEffect(() => {
    if (isFocused) {
      setFocusedTab(routeKey);
    }
  }, [isFocused, routeKey, setFocusedTab]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      onTabScroll(routeKey, event.contentOffset.y);
    }
  });

  const renderItem = useCallback(
    ({ item }: { item: FeedItem }) => (
      <View style={styles.itemContainer}>
        <Text variant="title">{item.title}</Text>
        {item.subtitle ? (
          <Text variant="caption" style={styles.subtitle}>
            {item.subtitle}
          </Text>
        ) : null}
      </View>
    ),
    [styles]
  );

  return (
    <Animated.FlatList
      data={items}
      keyExtractor={(item: FeedItem) => item.id}
      renderItem={renderItem}
      scrollEventThrottle={16}
      contentContainerStyle={styles.contentContainer}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
      ListEmptyComponent={
        <Text variant="caption" style={styles.emptyText}>
          {Strings.Feed.emptyList}
        </Text>
      }
      onScroll={scrollHandler}
      onEndReachedThreshold={0.4}
      onEndReached={onEndReached}
    />
  );
}
