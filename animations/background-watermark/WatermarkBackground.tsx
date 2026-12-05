/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Subtle paper-filigree rings and a diffuse light around a centered splash mark. */
export const watermarkRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 60000, drift: 0.002 },
  layers: [
    {
      type: 'rings',
      x: 0.5,
      y: 0.5,
      spacing: 23,
      count: 10,
      lineWidth: 0.7,
      opacity: { light: 0.13, dark: 0.17 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.68,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.68 },
    },
    { type: 'grain', scale: 3.4, opacity: { light: 0.075, dark: 0.095 } },
  ],
};

export type WatermarkBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware paper watermark for mobile splash screens. */
export function WatermarkBackground(props: WatermarkBackgroundProps) {
  return <BaseBackground {...props} recipe={watermarkRecipe} />;
}

export default WatermarkBackground;
