/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A fine technical grid with a single luminous accent above the sign-in form. */
export const quietGridRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 30000, drift: 0.008 },
  layers: [
    {
      type: 'grid',
      spacing: 18,
      lineWidth: 0.55,
      opacity: { light: 0.16, dark: 0.23 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.19,
      radius: 0.48,
      color: 'accent',
      opacity: { light: 0.55, dark: 0.66 },
    },
  ],
};

export type QuietGridBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Animated, theme-aware fine grid for sign-in screens. */
export function QuietGridBackground(props: QuietGridBackgroundProps) {
  return <BaseBackground {...props} recipe={quietGridRecipe} />;
}

export default QuietGridBackground;
