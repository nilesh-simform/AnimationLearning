import { FEED_TAB_ROUTES } from '../../constants';
import type { ErrorResponse, FeedItem } from '../../types';

/**
 * The state of a single feed tab's paginated list.
 * @property {FeedItem[]} items - The items loaded so far for this tab.
 * @property {number} page - The last successfully loaded page number.
 * @property {boolean} hasMore - Whether there are more pages to load.
 * @property {boolean} isLoading - Whether a page request is in flight.
 * @property {boolean} isRefreshing - Whether a pull-to-refresh request is in flight.
 * @property {ErrorResponse | undefined} error - The error object if there was an error.
 */
export interface FeedListStateType {
  items: FeedItem[];
  page: number;
  hasMore: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  error?: ErrorResponse;
}

/**
 * The state of the feed reducer, keyed by tab route.
 */
export type FeedStateType = Record<FEED_TAB_ROUTES, FeedListStateType>;

const emptyTabState: FeedListStateType = {
  items: [],
  page: 0,
  hasMore: true,
  isLoading: false,
  isRefreshing: false,
  error: undefined
};

/**
 * Defining the initial state of the feed reducer.
 * @returns {FeedStateType} The initial state of the feed reducer.
 */
const INITIAL_STATE: FeedStateType = {
  [FEED_TAB_ROUTES.All]: { ...emptyTabState },
  [FEED_TAB_ROUTES.Following]: { ...emptyTabState },
  [FEED_TAB_ROUTES.Trending]: { ...emptyTabState },
  [FEED_TAB_ROUTES.Saved]: { ...emptyTabState }
};

export default INITIAL_STATE;
