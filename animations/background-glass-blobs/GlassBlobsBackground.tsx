/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Three broad, softly focused accent lights for a polished sign-in screen. */
export const glassBlobsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 34000, drift: 0.014 },
  layers: [
    {
      type: 'glow',
      x: 0.14,
      y: 0.16,
      radius: 0.5,
      color: 'accent',
      opacity: { light: 0.55, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.88,
      y: 0.22,
      radius: 0.46,
      color: 'accent-shift',
      hueShift: 42,
      opacity: { light: 0.44, dark: 0.58 },
    },
    {
      type: 'glow',
      x: 0.56,
      y: 0.46,
      radius: 0.38,
      color: 'accent-shift',
      hueShift: -32,
      opacity: { light: 0.32, dark: 0.48 },
    },
    { type: 'grain', scale: 5, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type GlassBlobsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow frosted-glass blob field that follows the active Base theme. */
export function GlassBlobsBackground(props: GlassBlobsBackgroundProps) {
  return <BaseBackground {...props} recipe={glassBlobsRecipe} />;
}

export default GlassBlobsBackground;
