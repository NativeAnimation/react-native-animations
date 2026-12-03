/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A crosswoven linen texture and warm upper-left light for sign-in screens. */
export const linenRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.54,
  motion: { periodMs: 30000, drift: 0 },
  layers: [
    {
      type: 'stripes',
      angle: 0,
      spacing: 5.2,
      width: 0.72,
      softness: 2.2,
      x: 0.15,
      y: 0.2,
      radius: 0.92,
      color: 'accent-shift',
      hueShift: -18,
      opacity: { light: 0.19, dark: 0.16 },
    },
    {
      type: 'stripes',
      angle: 1.5708,
      spacing: 6.4,
      width: 0.65,
      softness: 2.4,
      x: 0.2,
      y: 0.18,
      radius: 0.9,
      color: 'accent-shift',
      hueShift: 12,
      opacity: { light: 0.11, dark: 0.13 },
    },
    {
      type: 'glow',
      x: 0.08,
      y: 0.05,
      radius: 0.75,
      color: 'accent-shift',
      hueShift: -26,
      opacity: { light: 0.54, dark: 0.6 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.045, dark: 0.055 } },
  ],
};

export type LinenBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware woven texture designed for mobile sign-in screens. */
export function LinenBackground(props: LinenBackgroundProps) {
  return <BaseBackground {...props} recipe={linenRecipe} animated={false} />;
}

export default LinenBackground;
