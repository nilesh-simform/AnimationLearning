import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import React from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { FEED_TAB_ROUTES, Strings } from '../../constants';
import { useStatusBarHeight, useTheme } from '../../hooks';
import { Colors } from '../../theme';
import { FeedHeader } from './feed-header';
import { FeedTabScreen } from './feed-tab-screen';
import {
  FeedScrollProvider,
  getCollapseTranslateY,
  useFeedScrollContext
} from './FeedScrollContext';
import styleSheet from './FeedStyles';
import useFeed from './useFeed';
import type { FeedTabParamList } from './FeedTypes';

const TopTab = createMaterialTopTabNavigator<FeedTabParamList>();

/**
 * The sticky top-tab navigator. Wrapped in an Animated.View that translates up by the same
 * amount as FeedHeader, so the tab bar always sits flush under the header and comes to rest
 * at the top of the screen once the header is fully collapsed.
 * @returns {React.ReactElement} A React element.
 */
function FeedTabNavigator(): React.ReactElement {
  const { theme, styles } = useTheme(styleSheet);
  const { scrollY, collapsibleHeight, tabBarHeight } = useFeedScrollContext();

  // Ranges collapsibleHeight -> 0 (opposite direction of the header's translateY) so the
  // navigator's top edge always sits flush under the header, while the wrapper itself fills the
  // full safe-content height - keeping its bottom edge pinned to the screen bottom at every point
  // of the collapse, instead of lifting off and exposing blank space beneath it.
  const navigatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY:
          collapsibleHeight.value + getCollapseTranslateY(scrollY.value, collapsibleHeight.value)
      }
    ]
  }));

  return (
    <Animated.View style={[styles.navigatorWrapper, navigatorAnimatedStyle]}>
      <TopTab.Navigator
        screenOptions={{
          lazy: true,
          swipeEnabled: true,
          tabBarActiveTintColor: Colors[theme]?.primary,
          tabBarInactiveTintColor: Colors[theme]?.gray,
          tabBarIndicatorStyle: { backgroundColor: Colors[theme]?.primary },
          tabBarStyle: { backgroundColor: Colors[theme]?.white, height: tabBarHeight }
        }}
      >
        <TopTab.Screen
          name={FEED_TAB_ROUTES.All}
          component={FeedTabScreen}
          options={{ title: Strings.Feed.tabAll }}
        />
        <TopTab.Screen
          name={FEED_TAB_ROUTES.Following}
          component={FeedTabScreen}
          options={{ title: Strings.Feed.tabFollowing }}
        />
        <TopTab.Screen
          name={FEED_TAB_ROUTES.Trending}
          component={FeedTabScreen}
          options={{ title: Strings.Feed.tabTrending }}
        />
        <TopTab.Screen
          name={FEED_TAB_ROUTES.Saved}
          component={FeedTabScreen}
          options={{ title: Strings.Feed.tabSaved }}
        />
      </TopTab.Navigator>
    </Animated.View>
  );
}

/**
 * The Feed screen: a collapsible "Hello, {username}" header with a short description, above a
 * sticky material-top-tabs bar with 3-4 paginated-list tabs. Scrolling down on any tab hides the
 * header and pins the tab bar to the top; scrolling up brings the header back.
 * @returns {React.ReactElement} A React element.
 */
export default function FeedScreen(): React.ReactElement {
  const { styles } = useTheme(styleSheet);
  const { username, description, collapsibleHeight, tabBarHeight } = useFeed();
  const statusBarHeight = useStatusBarHeight();

  return (
    <FeedScrollProvider collapsibleHeight={collapsibleHeight} tabBarHeight={tabBarHeight}>
      <View style={[styles.screen, styles.screenView]}>
        {/* Fixed, never-animated status bar inset - the collapse animation below never reaches into it */}
        <View style={{ height: statusBarHeight }} />
        <View style={styles.safeContent}>
          <FeedTabNavigator />
          <FeedHeader
            username={username}
            description={description}
            initialCollapsibleHeight={collapsibleHeight}
          />
        </View>
      </View>
    </FeedScrollProvider>
  );
}
