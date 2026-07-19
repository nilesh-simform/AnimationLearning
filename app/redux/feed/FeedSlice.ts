import {
  createSlice,
  type ActionReducerMapBuilder,
  type Draft,
  type PayloadAction
} from '@reduxjs/toolkit';
import { authorizedAPI, createAsyncThunkWithCancelToken, type ThunkArg } from '../../configs';
import { APIConst, FEED_TAB_ROUTES, ToolkitAction } from '../../constants';
import INITIAL_STATE, { type FeedStateType } from './FeedInitial';
import type { FeedListResponse } from '../../types';

/**
 * Creates an async thunk action creator that fetches a single page of a feed tab's list.
 * @param {string} [typePrefix='feed/list'] - The prefix for the thunk type.
 * @param {Method} [method='get'] - The HTTP method to use, GET.
 * @param {string} [url='/feed/:tab'] - The url of the feed list endpoint.
 * @param {ApisauceInstance} api - The authorizedAPI API instance to use.
 */
const feedListRequest = createAsyncThunkWithCancelToken<FeedListResponse>(
  ToolkitAction.feedList,
  'GET',
  APIConst.feedList,
  authorizedAPI
);

/**
 * Reads the tab this thunk request/response belongs to from the thunk arg's params.
 * @param {ThunkArg | undefined} arg - the thunk arg dispatched with the request.
 * @returns {FEED_TAB_ROUTES} the tab the request/response belongs to.
 */
function getTabFromArg(arg: ThunkArg | undefined): FEED_TAB_ROUTES {
  return (arg?.params?.tab ?? FEED_TAB_ROUTES.All) as FEED_TAB_ROUTES;
}

/**
 * Creating a feed slice of the redux store, keyed by tab.
 * @param {FeedStateType} state - The current state of the feed reducer.
 * @param {Action} action - The action to handle.
 * @returns {FeedStateType} The new state of the feed reducer.
 */
const feedSlice = createSlice({
  name: 'feed',
  initialState: INITIAL_STATE,
  reducers: {
    resetTab: (state: Draft<FeedStateType>, action: PayloadAction<{ tab: FEED_TAB_ROUTES }>) => {
      const { tab } = action.payload;
      state[tab].items = [];
      state[tab].page = 0;
      state[tab].hasMore = true;
      state[tab].error = undefined;
    }
  },
  extraReducers: (builder: ActionReducerMapBuilder<FeedStateType>) => {
    builder.addCase(feedListRequest.pending, (state: Draft<FeedStateType>, action) => {
      const tab = getTabFromArg(action.meta.arg);
      const isRefresh = (action.meta.arg?.params?.page ?? 1) === 1;
      state[tab].isLoading = !isRefresh;
      state[tab].isRefreshing = isRefresh;
    });
    builder.addCase(feedListRequest.fulfilled, (state: Draft<FeedStateType>, action) => {
      const tab = getTabFromArg(action.meta.arg);
      const isRefresh = (action.meta.arg?.params?.page ?? 1) === 1;
      state[tab].items = isRefresh
        ? action.payload.items
        : [...state[tab].items, ...action.payload.items];
      state[tab].page = action.payload.page;
      state[tab].hasMore = action.payload.hasMore;
      state[tab].isLoading = false;
      state[tab].isRefreshing = false;
    });
    builder.addCase(feedListRequest.rejected, (state: Draft<FeedStateType>, action) => {
      const tab = getTabFromArg(action.meta.arg);
      state[tab].isLoading = false;
      state[tab].isRefreshing = false;
      state[tab].error = action.payload;
    });
  }
});

/* Exporting the reducer function that will be used in the root reducer. */
export const FeedReducer = feedSlice.reducer;

/**
 * Creates an object with all of the actions for the feed slice.
 * @returns {Object} - An object with all of the actions for the feed slice.
 */
export const FeedActions = { ...feedSlice.actions, feedListRequest };
