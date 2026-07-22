import type React from 'react';

/**
 * The props for the FeedHeader component.
 * @property {string} username - The signed-in user's name, rendered as "Hello, {username}".
 * @property {string} description - The short (3-4 line) description shown below the greeting.
 * @property {React.ReactElement} rightView - Right-aligned icon(s)/custom UI for the greeting row.
 * @property {number} initialCollapsibleHeight - Fallback height used before the real content is measured via onLayout.
 */
export interface FeedHeaderPropsType {
  username: string;
  description: string;
  rightView?: React.ReactElement;
  initialCollapsibleHeight: number;
}
