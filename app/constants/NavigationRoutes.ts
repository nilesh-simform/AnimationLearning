/**
 * An enum of the possible routes in the application.
 */
export enum ROUTES {
  RootMain = 'Main',
  Home = 'Home',
  Details = 'Details',
  SignIn = 'SignIn',
  Feed = 'Feed',
  NotFound = 'NotFound'
}

/**
 * An enum of the tab routes nested inside the Feed screen's top tab navigator.
 */
export enum FEED_TAB_ROUTES {
  All = 'All',
  Following = 'Following',
  Trending = 'Trending',
  Saved = 'Saved'
}
