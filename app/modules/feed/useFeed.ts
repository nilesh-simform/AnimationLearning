import { useMemo } from 'react';
import { AuthSelectors, useAppSelector } from '../../redux';
import { scale } from '../../theme';
import { I18n } from '../../translations';
import type { FeedHookReturnType } from './FeedTypes';

/** Fixed height (px, pre-scale) of the greeting + right-icons row. */
const GREETING_ROW_HEIGHT = 50;

/** Fixed height (px, pre-scale) of the 3-4 line description block. */
const DESCRIPTION_BLOCK_HEIGHT = 76;

/** Fixed height (px, pre-scale) of the sticky top tab bar. */
const TAB_BAR_HEIGHT = 48;

/**
 * Hook that provides the data and fixed layout metrics the Feed screen needs.
 * Layout heights are fixed scale() constants rather than runtime-measured, so the
 * collapse animation's interpolation ranges stay deterministic. collapsibleHeight
 * intentionally excludes the status bar inset - that's a fixed, never-collapsing offset
 * applied separately by FeedScreen, so the tab bar never rises up behind the notch.
 * @returns {FeedHookReturnType} the feed screen's greeting/description text and layout metrics.
 */
export default function useFeed(): FeedHookReturnType {
  const user = useAppSelector(AuthSelectors.getUser);

  const username = user?.displayName ?? user?.email ?? '';
  const description = I18n.t('feed:description');

  const collapsibleHeight = useMemo<number>(
    () => scale(GREETING_ROW_HEIGHT) + scale(DESCRIPTION_BLOCK_HEIGHT),
    []
  );
  const tabBarHeight = useMemo<number>(() => scale(TAB_BAR_HEIGHT), []);

  return { username, description, collapsibleHeight, tabBarHeight };
}
