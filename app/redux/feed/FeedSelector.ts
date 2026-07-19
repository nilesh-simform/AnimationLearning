import type { FEED_TAB_ROUTES } from '../../constants';
import type { ErrorResponse, FeedItem } from '../../types';
import type { RootStateType } from '../Store';
import type { FeedListStateType } from './FeedInitial';

/**
 * A type that contains all the selectors for the feed state.
 */
interface FeedSelectorsType {
  getTab: (state: RootStateType, tab: FEED_TAB_ROUTES) => FeedListStateType;
  getTabList: (state: RootStateType, tab: FEED_TAB_ROUTES) => FeedItem[];
  getTabLoading: (state: RootStateType, tab: FEED_TAB_ROUTES) => boolean;
  getTabRefreshing: (state: RootStateType, tab: FEED_TAB_ROUTES) => boolean;
  getTabHasMore: (state: RootStateType, tab: FEED_TAB_ROUTES) => boolean;
  getTabError: (state: RootStateType, tab: FEED_TAB_ROUTES) => ErrorResponse | undefined;
}

/**
 * A type containing the selectors for the feed state, keyed by tab.
 * @type {FeedSelectorsType}
 */
const FeedSelectors: FeedSelectorsType = {
  getTab: (state: RootStateType, tab: FEED_TAB_ROUTES): FeedListStateType => state.feed[tab],
  getTabList: (state: RootStateType, tab: FEED_TAB_ROUTES): FeedItem[] => state.feed[tab].items,
  getTabLoading: (state: RootStateType, tab: FEED_TAB_ROUTES): boolean => state.feed[tab].isLoading,
  getTabRefreshing: (state: RootStateType, tab: FEED_TAB_ROUTES): boolean =>
    state.feed[tab].isRefreshing,
  getTabHasMore: (state: RootStateType, tab: FEED_TAB_ROUTES): boolean => state.feed[tab].hasMore,
  getTabError: (state: RootStateType, tab: FEED_TAB_ROUTES): ErrorResponse | undefined =>
    state.feed[tab].error
};

export default FeedSelectors;
