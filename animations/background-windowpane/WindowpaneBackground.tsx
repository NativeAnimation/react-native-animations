/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A still, twin-pane window glow with a quiet paper grain for home onboarding. */
export const windowpaneRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 30000, drift: 0.003 },
  layers: [
    {
      type: 'glow',
      x: 0.14,
      y: 0.15,
      radius: 0.39,
      color: 'accent',
      opacity: { light: 0.62, dark: 0.68 },
    },
    {
      type: 'glow',
      x: 0.3,
      y: 0.15,
      radius: 0.39,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.64 },
    },
    {
      type: 'grid',
      spacing: 36,
      lineWidth: 0.85,
      opacity: { light: 0.075, dark: 0.09 },
    },
    { type: 'grain', scale: 2.6, opacity: { light: 0.085, dark: 0.1 } },
  ],
};

export type WindowpaneBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware window-light background for home onboarding. */
export function WindowpaneBackground(props: WindowpaneBackgroundProps) {
  return <BaseBackground {...props} recipe={windowpaneRecipe} />;
}

export default WindowpaneBackground;
