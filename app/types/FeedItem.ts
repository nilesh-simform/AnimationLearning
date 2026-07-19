/**
 * Represents a single item in a feed tab's paginated list.
 */
export interface FeedItem {
  id: string;
  title: string;
  subtitle?: string;
}

/**
 * Represents the response from the feed list API request.
 */
export interface FeedListResponse {
  items: FeedItem[];
  page: number;
  hasMore: boolean;
  message?: string;
}
