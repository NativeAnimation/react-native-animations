/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A low sunrise glow frames a centered splash mark with slow, gentle breathing. */
export const dawnHaloRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 56000, drift: 0 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.74,
      radius: 0.64,
      color: 'accent-shift',
      hueShift: -35,
      pulse: 0.1,
      opacity: { light: 0.68, dark: 0.72 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.28,
      radius: 0.34,
      color: 'accent',
      pulse: 0.12,
      opacity: { light: 0.58, dark: 0.66 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type DawnHaloBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware sunrise halo for calm mobile splash screens. */
export function DawnHaloBackground(props: DawnHaloBackgroundProps) {
  return <BaseBackground {...props} recipe={dawnHaloRecipe} />;
}

export default DawnHaloBackground;
