/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A broad, animated color veil carries the onboarding artwork. */
export const auroraVeilRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 26000, drift: 0.035 },
  layers: [
    {
      type: 'glow',
      x: 0.2,
      y: 0.16,
      radius: 0.68,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.68 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.32,
      radius: 0.58,
      color: 'accent-shift',
      hueShift: 38,
      opacity: { light: 0.46, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.48,
      y: 0.02,
      radius: 0.56,
      color: 'accent-shift',
      hueShift: -46,
      opacity: { light: 0.38, dark: 0.54 },
    },
    { type: 'grain', scale: 4, opacity: { light: 0.035, dark: 0.045 } },
  ],
};

export type AuroraVeilBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Animated, theme-aware color veils designed for onboarding screens. */
export function AuroraVeilBackground(props: AuroraVeilBackgroundProps) {
  return <BaseBackground {...props} recipe={auroraVeilRecipe} />;
}

export default AuroraVeilBackground;
