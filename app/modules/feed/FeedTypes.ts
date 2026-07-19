import type { FEED_TAB_ROUTES } from '../../constants';

/**
 * The route param list for the top tab navigator nested inside the Feed screen.
 */
// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type FeedTabParamList = {
  [FEED_TAB_ROUTES.All]: undefined;
  [FEED_TAB_ROUTES.Following]: undefined;
  [FEED_TAB_ROUTES.Trending]: undefined;
  [FEED_TAB_ROUTES.Saved]: undefined;
};

/**
 * The return type of the useFeed hook.
 * @property {string} username - The signed-in user's display name for the greeting.
 * @property {string} description - The short description shown below the greeting.
 * @property {number} collapsibleHeight - The height (in px) of the greeting + description block, i.e. the region that collapses on scroll.
 * @property {number} tabBarHeight - The height (in px) of the top tab bar.
 */
export interface FeedHookReturnType {
  username: string;
  description: string;
  collapsibleHeight: number;
  tabBarHeight: number;
}
