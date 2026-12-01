/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A deep, multicolor mesh with a softer pastel translation for light mode. */
export const nightMeshRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.48,
  motion: { periodMs: 44000, drift: 0.018 },
  layers: [
    {
      type: 'glow',
      x: 0.08,
      y: 0.12,
      radius: 0.58,
      color: 'accent-shift',
      hueShift: -38,
      opacity: { light: 0.42, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.9,
      y: 0.15,
      radius: 0.6,
      color: 'accent',
      opacity: { light: 0.44, dark: 0.68 },
    },
    {
      type: 'glow',
      x: 0.32,
      y: 0.43,
      radius: 0.48,
      color: 'accent-shift',
      hueShift: 38,
      opacity: { light: 0.34, dark: 0.53 },
    },
    {
      type: 'glow',
      x: 0.78,
      y: 0.5,
      radius: 0.47,
      color: 'accent-shift',
      hueShift: 174,
      opacity: { light: 0.3, dark: 0.48 },
    },
    {
      type: 'glow',
      x: 0.52,
      y: 0.82,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: -108,
      opacity: { light: 0.24, dark: 0.32 },
    },
    { type: 'grain', scale: 4, opacity: { light: 0.03, dark: 0.045 } },
  ],
};

export type NightMeshBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, premium mesh gradient for mobile paywalls. */
export function NightMeshBackground(props: NightMeshBackgroundProps) {
  return <BaseBackground {...props} recipe={nightMeshRecipe} />;
}

export default NightMeshBackground;
