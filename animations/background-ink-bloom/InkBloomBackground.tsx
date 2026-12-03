/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Layered ink blooms and faint water rings frame a centered splash mark. */
export const inkBloomRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 56000, drift: 0.008 },
  layers: [
    {
      type: 'glow',
      x: 0.46,
      y: 0.3,
      radius: 0.52,
      color: 'accent',
      opacity: { light: 0.72, dark: 0.74 },
    },
    {
      type: 'glow',
      x: 0.38,
      y: 0.72,
      radius: 0.46,
      color: 'accent-shift',
      hueShift: -24,
      opacity: { light: 0.6, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.8,
      y: 0.56,
      radius: 0.3,
      color: 'accent-shift',
      hueShift: 40,
      opacity: { light: 0.42, dark: 0.5 },
    },
    {
      type: 'rings',
      x: 0.5,
      y: 0.5,
      spacing: 34,
      count: 6,
      lineWidth: 1.2,
      opacity: { light: 0.14, dark: 0.18 },
    },
    { type: 'grain', scale: 2.6, opacity: { light: 0.07, dark: 0.09 } },
  ],
};

export type InkBloomBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow-breathing, theme-aware ink bloom for centered mobile splash screens. */
export function InkBloomBackground(props: InkBloomBackgroundProps) {
  return <BaseBackground {...props} recipe={inkBloomRecipe} />;
}

export default InkBloomBackground;
