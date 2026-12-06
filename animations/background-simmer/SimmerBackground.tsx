/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Soft rising vapor bands and low kitchen light for centered empty states. */
export const simmerRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.4, anchor: 'center' },
  motion: { periodMs: 56000, drift: 0 },
  layers: [
    {
      type: 'stripes',
      angle: 0.04,
      spacing: 112,
      width: 40,
      softness: 64,
      x: 0.5,
      y: 1.0,
      radius: 0.58,
      color: 'accent',
      opacity: { light: 0.26, dark: 0.2 },
      drift: 5,
    },
    {
      type: 'stripes',
      angle: -0.035,
      spacing: 132,
      width: 32,
      softness: 56,
      x: 0.52,
      y: 1.0,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: 25,
      opacity: { light: 0.18, dark: 0.16 },
      drift: -4,
    },
    {
      type: 'glow',
      x: 0.18,
      y: 0.98,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: -25,
      opacity: { light: 0.4, dark: 0.36 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.98,
      radius: 0.5,
      color: 'accent',
      opacity: { light: 0.4, dark: 0.36 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.022, dark: 0.03 } },
  ],
};

export type SimmerBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static-by-default, theme-aware vapor background for mobile empty states. */
export function SimmerBackground(props: SimmerBackgroundProps) {
  return <BaseBackground {...props} recipe={simmerRecipe} />;
}

export default SimmerBackground;
