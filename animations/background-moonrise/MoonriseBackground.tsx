/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A quiet moon glow and sparse stars frame a clean centered splash mark. */
export const moonriseRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 76000, drift: 0 },
  layers: [
    {
      type: 'glow',
      x: 0.7,
      y: 0.22,
      radius: 0.1,
      color: 'accent',
      opacity: { light: 0.82, dark: 0.84 },
    },
    {
      type: 'glow',
      x: 0.7,
      y: 0.22,
      radius: 0.4,
      color: 'accent-shift',
      hueShift: -18,
      opacity: { light: 0.3, dark: 0.38 },
    },
    {
      type: 'stars',
      density: 2.2,
      minRadius: 0.7,
      maxRadius: 1.5,
      twinkle: 0.035,
      y0: 0.035,
      y1: 0.48,
      color: 'accent',
      opacity: { light: 0.18, dark: 0.2 },
    },
  ],
};

export type MoonriseBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware night-sky atmosphere for splash screens. */
export function MoonriseBackground(props: MoonriseBackgroundProps) {
  return <BaseBackground {...props} recipe={moonriseRecipe} />;
}

export default MoonriseBackground;
