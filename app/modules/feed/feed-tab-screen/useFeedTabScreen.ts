import { useCallback, useEffect, useRef, useState } from 'react';
import type { FeedTabScreenHookReturnType } from './FeedTabScreenTypes';
import type { FEED_TAB_ROUTES } from '../../../constants';
import type { FeedItem } from '../../../types';

/** Number of dummy items generated per page. */
const PAGE_SIZE = 20;

/** Dummy dataset caps out after this many pages (no API available yet). */
const MAX_PAGES = 5;

/** Simulated network delay (ms) for the dummy data fetch. */
const FETCH_DELAY_MS = 600;

/**
 * Generates a page of dummy feed items for a tab.
 * TODO: replace with the real feedListRequest thunk (app/redux/feed) once the API is available.
 * @param {FEED_TAB_ROUTES} routeKey - the tab this page belongs to.
 * @param {number} page - the page number to generate.
 * @returns {FeedItem[]} the generated items.
 */
function generateDummyItems(routeKey: FEED_TAB_ROUTES, page: number): FeedItem[] {
  return Array.from({ length: PAGE_SIZE }, (_, index) => {
    const itemNumber = (page - 1) * PAGE_SIZE + index + 1;
    return {
      id: `${routeKey}-${itemNumber}`,
      title: `${routeKey} post #${itemNumber}`,
      subtitle: `Dummy content for the ${routeKey} tab`
    };
  });
}

/**
 * Hook that loads and paginates a single Feed tab's list, and exposes onEndReached/onRefresh
 * handlers for the tab's FlatList. Currently backed by generated dummy data (no API available
 * yet); swap the internals for app/redux/feed's feedListRequest thunk once one is.
 * @param {FEED_TAB_ROUTES} routeKey - the tab this hook manages.
 * @returns {FeedTabScreenHookReturnType} the tab's list state and pagination handlers.
 */
export default function useFeedTabScreen(routeKey: FEED_TAB_ROUTES): FeedTabScreenHookReturnType {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [page, setPage] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const fetchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasMore = page < MAX_PAGES;

  const fetchPage = useCallback(
    (pageNumber: number, isRefresh: boolean = false): void => {
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      fetchTimeoutRef.current = setTimeout(() => {
        const newItems = generateDummyItems(routeKey, pageNumber);
        setItems((previousItems) => (isRefresh ? newItems : [...previousItems, ...newItems]));
        setPage(pageNumber);
        setIsLoading(false);
        setIsRefreshing(false);
      }, FETCH_DELAY_MS);
    },
    [routeKey]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- kicks off the initial page fetch on mount
    fetchPage(1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (fetchTimeoutRef.current) {
        clearTimeout(fetchTimeoutRef.current);
      }
    };
  }, []);

  const onEndReached = useCallback((): void => {
    if (hasMore && !isLoading && !isRefreshing) {
      fetchPage(page + 1);
    }
  }, [hasMore, isLoading, isRefreshing, page, fetchPage]);

  const onRefresh = useCallback((): void => {
    fetchPage(1, true);
  }, [fetchPage]);

  return { items, isLoading, isRefreshing, hasMore, error: undefined, onEndReached, onRefresh };
}
