import React, { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import {
  Extrapolation,
  interpolate,
  useSharedValue,
  type SharedValue
} from 'react-native-reanimated';
import { FEED_TAB_ROUTES } from '../../constants';

/**
 * Clamps a value between a min and max bound. Defined as a top-level worklet
 * since it's invoked from the UI-thread scroll handler.
 * @param {number} value - the value to clamp.
 * @param {number} min - the lower bound.
 * @param {number} max - the upper bound.
 * @returns {number} the clamped value.
 */
function clamp(value: number, min: number, max: number): number {
  'worklet';
  return Math.min(Math.max(value, min), max);
}

/**
 * Shared worklet used by both the header block and the tab-bar/navigator wrapper so they
 * translate up by the exact same amount, keeping the tab bar flush under the header at every
 * point of the collapse and leaving it resting at y=0 once fully collapsed.
 * @param {number} scrollYValue - the current scrollY shared value.
 * @param {number} collapsibleHeight - the height of the region above the tab bar.
 * @returns {number} the translateY to apply.
 */
export function getCollapseTranslateY(scrollYValue: number, collapsibleHeight: number): number {
  'worklet';
  return interpolate(
    scrollYValue,
    [0, collapsibleHeight],
    [0, -collapsibleHeight],
    Extrapolation.CLAMP
  );
}

interface FeedScrollContextType {
  /** Single canonical value, clamped to [0, collapsibleHeight], driving the header/tab-bar transform. */
  scrollY: SharedValue<number>;
  /** Last raw contentOffset.y seen per tab, so tab switches resume without a jump. */
  activeTabScrollY: SharedValue<Record<FEED_TAB_ROUTES, number>>;
  /** The tab currently focused - only its scroll deltas are allowed to drive scrollY. */
  focusedTabKey: SharedValue<FEED_TAB_ROUTES>;
  /**
   * Height (px) of the region above the tab bar - the interpolation range for the collapse.
   * Starts at the seed estimate passed to FeedScrollProvider and is corrected once FeedHeader
   * measures its real content via onLayout, so screens with no/short/long descriptions all get
   * the right amount of reserved space instead of a one-size-fits-all constant.
   */
  collapsibleHeight: SharedValue<number>;
  /** Height (px) of the sticky tab bar itself. */
  tabBarHeight: number;
  /**
   * Worklet: feed a tab's raw scroll offset into the shared scroll state. Call this from each
   * tab's useAnimatedScrollHandler onScroll callback.
   */
  onTabScroll: (routeKey: FEED_TAB_ROUTES, offsetY: number) => void;
  /** Marks which tab is currently focused - call from JS when the active tab index changes. */
  setFocusedTab: (routeKey: FEED_TAB_ROUTES) => void;
  /** Updates collapsibleHeight to a real measured value - call from FeedHeader's onLayout. */
  setCollapsibleHeight: (height: number) => void;
}

const FeedScrollContext = createContext<FeedScrollContextType | undefined>(undefined);

interface FeedScrollProviderProps {
  /** Initial estimate used until FeedHeader's onLayout reports the real measured height. */
  collapsibleHeight: number;
  tabBarHeight: number;
}

/**
 * Provides the Reanimated shared state driving the Feed screen's collapsible header animation,
 * shared across every tab's independently-scrolling FlatList.
 * @param {FeedScrollProviderProps} props - collapsibleHeight/tabBarHeight layout metrics.
 * @returns {React.ReactElement} the provider wrapping the Feed screen's children.
 */
export function FeedScrollProvider({
  collapsibleHeight: initialCollapsibleHeight,
  tabBarHeight,
  children
}: PropsWithChildren<FeedScrollProviderProps>): React.ReactElement {
  const scrollY = useSharedValue<number>(0);
  const collapsibleHeight = useSharedValue<number>(initialCollapsibleHeight);
  const focusedTabKey = useSharedValue<FEED_TAB_ROUTES>(FEED_TAB_ROUTES.All);
  const activeTabScrollY = useSharedValue<Record<FEED_TAB_ROUTES, number>>({
    [FEED_TAB_ROUTES.All]: 0,
    [FEED_TAB_ROUTES.Following]: 0,
    [FEED_TAB_ROUTES.Trending]: 0,
    [FEED_TAB_ROUTES.Saved]: 0
  });

  const value = useMemo<FeedScrollContextType>(
    () => ({
      scrollY,
      activeTabScrollY,
      focusedTabKey,
      collapsibleHeight,
      tabBarHeight,
      onTabScroll: (routeKey: FEED_TAB_ROUTES, offsetY: number) => {
        'worklet';
        // Clamp out iOS's negative overscroll (pull-to-refresh bounce) - otherwise the snap-back
        // to 0 once the bounce settles reads as a spurious downward scroll and hides the header.
        const clampedOffsetY = Math.max(offsetY, 0);
        const previousOffsetY = activeTabScrollY.value[routeKey];
        const delta = clampedOffsetY - previousOffsetY;
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
        activeTabScrollY.value = { ...activeTabScrollY.value, [routeKey]: clampedOffsetY };

        if (focusedTabKey.value === routeKey) {
          // Being at the very top of the focused list always means the header is fully visible -
          // otherwise a tab that's already at y=0 (e.g. just switched to, never scrolled) has no
          // room to produce the negative delta needed to reveal a header hidden by another tab.
          // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
          scrollY.value =
            clampedOffsetY === 0 ? 0 : clamp(scrollY.value + delta, 0, collapsibleHeight.value);
        }
      },
      setFocusedTab: (routeKey: FEED_TAB_ROUTES) => {
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
        focusedTabKey.value = routeKey;
        // If the tab being switched to is already sitting at its own top, show the header right
        // away rather than waiting on a scroll gesture to discover that.
        if (activeTabScrollY.value[routeKey] === 0) {
          // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
          scrollY.value = 0;
        }
      },
      setCollapsibleHeight: (height: number) => {
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
        collapsibleHeight.value = height;
        // Re-clamp scrollY against the newly measured bound, in case content (and thus the
        // reserved height) changed after the user had already scrolled against the old estimate.
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design
        scrollY.value = clamp(scrollY.value, 0, height);
      }
    }),
    [scrollY, activeTabScrollY, focusedTabKey, collapsibleHeight, tabBarHeight]
  );

  return <FeedScrollContext.Provider value={value}>{children}</FeedScrollContext.Provider>;
}

/**
 * Reads the shared Feed scroll/header animation state. Must be used within a FeedScrollProvider.
 * @returns {FeedScrollContextType} the shared scroll context.
 */
export function useFeedScrollContext(): FeedScrollContextType {
  const context = useContext(FeedScrollContext);
  if (!context) {
    throw new Error('useFeedScrollContext must be used within a FeedScrollProvider');
  }
  return context;
}
