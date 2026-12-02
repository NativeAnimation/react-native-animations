/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A soft radial mist bloom surrounds the logo without carving out its center. */
export const mistBloomRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 52000, drift: 0 },
  layers: [
    {
      type: 'glow',
      x: 0.28,
      y: 0.32,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 0,
      opacity: { light: 0.66, dark: 0.64 },
    },
    {
      type: 'glow',
      x: 0.72,
      y: 0.34,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 52,
      opacity: { light: 0.6, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.28,
      y: 0.68,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 52,
      opacity: { light: 0.6, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.72,
      y: 0.66,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 0,
      opacity: { light: 0.66, dark: 0.64 },
    },
    { type: 'grain', scale: 2.2, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type MistBloomBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware mist glow for calm mobile splash screens. */
export function MistBloomBackground(props: MistBloomBackgroundProps) {
  return <BaseBackground {...props} recipe={mistBloomRecipe} />;
}

export default MistBloomBackground;
