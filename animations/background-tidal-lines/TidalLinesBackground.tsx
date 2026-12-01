/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Three fine, slow ribbons for a calm sign-in screen. */
export const tidalLinesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 52000, drift: 0.006 },
  layers: [
    {
      type: 'waves',
      y: 0.065,
      amplitude: 0.01,
      thickness: 0.012,
      frequency: 1.4,
      count: 1,
      gap: 0,
      color: 'accent-shift',
      hueShift: 18,
      drift: 0.12,
      opacity: { light: 0.3, dark: 0.24 },
    },
    {
      type: 'waves',
      y: 0.125,
      amplitude: 0.012,
      thickness: 0.014,
      frequency: 2.25,
      count: 1,
      gap: 0,
      color: 'accent',
      drift: 0.08,
      opacity: { light: 0.28, dark: 0.22 },
    },
    {
      type: 'waves',
      y: 0.18,
      amplitude: 0.006,
      thickness: 0.012,
      frequency: 0.85,
      count: 1,
      gap: 0,
      color: 'accent-shift',
      hueShift: -24,
      drift: 0.14,
      opacity: { light: 0.26, dark: 0.2 },
    },
  ],
};

export type TidalLinesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A theme-aware, slowly drifting waterline backdrop for sign-in screens. */
export function TidalLinesBackground(props: TidalLinesBackgroundProps) {
  return <BaseBackground {...props} recipe={tidalLinesRecipe} />;
}

export default TidalLinesBackground;
