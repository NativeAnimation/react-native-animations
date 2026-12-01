/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A full-circle two-tone conic light slowly turns around the splash mark. */
export const sunburstRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.24, anchor: 'center' },
  motion: { periodMs: 44000, drift: 0.008 },
  layers: [
    {
      type: 'conic',
      x: 0.5,
      y: 0.5,
      sweep: 6.2831853,
      softness: 0.28,
      reach: 0.92,
      rotation: 0.06,
      spokes: 4,
      calmRadius: 0.14,
      color: 'accent',
      opacity: { light: 0.7, dark: 0.62 },
    },
    {
      type: 'conic',
      x: 0.5,
      y: 0.5,
      sweep: 6.2831853,
      softness: 0.34,
      reach: 0.82,
      rotation: -0.05,
      spokes: 4,
      calmRadius: 0.14,
      color: 'accent-shift',
      hueShift: 35,
      opacity: { light: 0.52, dark: 0.5 },
    },
  ],
};

export type SunburstBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

export function SunburstBackground(props: SunburstBackgroundProps) {
  return <BaseBackground {...props} recipe={sunburstRecipe} />;
}

export default SunburstBackground;
