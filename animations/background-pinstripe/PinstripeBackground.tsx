/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Fine diagonal pinstripes fade from a focused upper-right corner for sign-in screens. */
export const pinstripeRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 32000, drift: 0 },
  layers: [
    {
      type: 'stripes',
      angle: 0.82,
      spacing: 15,
      width: 0.8,
      softness: 2.4,
      x: 1.02,
      y: 0.02,
      radius: 0.25,
      color: 'accent',
      opacity: { light: 0.14, dark: 0.16 },
    },
    {
      type: 'glow',
      x: 0.98,
      y: 0.04,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: -24,
      opacity: { light: 0.28, dark: 0.42 },
    },
    { type: 'grain', scale: 5, opacity: { light: 0.018, dark: 0.025 } },
  ],
};

export type PinstripeBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Fine diagonal, theme-aware geometry for sign-in screens. */
export function PinstripeBackground(props: PinstripeBackgroundProps) {
  return <BaseBackground {...props} recipe={pinstripeRecipe} />;
}

export default PinstripeBackground;
