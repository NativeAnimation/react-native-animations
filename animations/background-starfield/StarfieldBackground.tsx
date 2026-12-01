/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A quiet, theme-aware star field with a deep focal light for splash screens. */
export const starfieldRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.3, anchor: 'center' },
  motion: { periodMs: 36000, drift: 0 },
  layers: [
    {
      type: 'stars',
      density: 10,
      minRadius: 1.1,
      maxRadius: 2.4,
      twinkle: 0.38,
      y0: 0.035,
      y1: 0.965,
      color: 'accent',
      opacity: { light: 0.72, dark: 0.58 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.84,
      radius: 0.7,
      color: 'accent-shift',
      hueShift: 24,
      opacity: { light: 0.64, dark: 0.5 },
    },
    { type: 'grain', scale: 4, opacity: { light: 0.018, dark: 0.03 } },
  ],
};

export type StarfieldBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware star field for centered splash screens. */
export function StarfieldBackground(props: StarfieldBackgroundProps) {
  return <BaseBackground {...props} recipe={starfieldRecipe} />;
}

export default StarfieldBackground;
