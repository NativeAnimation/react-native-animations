/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A prismatic fan of slow light beams that frames a centered splash mark. */
export const prismRaysRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.34, anchor: 'center' },
  motion: { periodMs: 32000, drift: 0.005 },
  layers: [
    {
      type: 'rays',
      x: 0.5,
      y: 0.49,
      spread: 1.75,
      count: 13,
      reach: 0.68,
      width: 0.075,
      color: 'accent-shift',
      hueShift: -18,
      rotation: 0.11,
      pulse: 0.1,
      opacity: { light: 0.35, dark: 0.45 },
    },
    {
      type: 'rays',
      x: 0.5,
      y: 0.49,
      spread: 1.75,
      count: 9,
      reach: 0.58,
      width: 0.045,
      color: 'accent-shift',
      hueShift: 24,
      rotation: -0.08,
      pulse: 0.14,
      opacity: { light: 0.2, dark: 0.29 },
    },
  ],
};

export type PrismRaysBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A theme-aware prismatic beam fan for splash screens. */
export function PrismRaysBackground(props: PrismRaysBackgroundProps) {
  return <BaseBackground {...props} recipe={prismRaysRecipe} />;
}

export default PrismRaysBackground;
