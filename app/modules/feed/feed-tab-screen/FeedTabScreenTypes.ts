import type { FEED_TAB_ROUTES } from '../../../constants';
import type { ErrorResponse, FeedItem } from '../../../types';

/**
 * The return type of the useFeedTabScreen hook.
 * @property {FeedItem[]} items - The items loaded so far for this tab.
 * @property {boolean} isLoading - Whether the next page is being fetched.
 * @property {boolean} isRefreshing - Whether a pull-to-refresh request is in flight.
 * @property {boolean} hasMore - Whether there are more pages to load.
 * @property {ErrorResponse | undefined} error - The error, if the last request failed.
 * @property {() => void} onEndReached - Call when the list is scrolled near the end, to load the next page.
 * @property {() => void} onRefresh - Call on pull-to-refresh, to reload the first page.
 */
export interface FeedTabScreenHookReturnType {
  items: FeedItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  hasMore: boolean;
  error?: ErrorResponse;
  onEndReached: () => void;
  onRefresh: () => void;
}

export interface FeedTabScreenPropsType {
  routeKey: FEED_TAB_ROUTES;
}
