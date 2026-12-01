/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A luminous, still mesh with an AA-limited halo behind the plan action. */
export const softMeshRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 40000, drift: 0.01 },
  layers: [
    {
      type: 'glow',
      x: 0.12,
      y: 0.2,
      radius: 0.64,
      color: 'accent',
      opacity: { light: 0.62, dark: 0.72 },
    },
    {
      type: 'glow',
      x: 0.9,
      y: 0.27,
      radius: 0.6,
      color: 'accent-shift',
      hueShift: 28,
      opacity: { light: 0.48, dark: 0.64 },
    },
    {
      type: 'glow',
      x: 0.52,
      y: 0.74,
      radius: 0.3,
      color: 'accent-shift',
      hueShift: -24,
      opacity: { light: 0.42, dark: 0.46 },
    },
  ],
};

export type SoftMeshBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Static by default; set `animated` to enable ambient drift. */
export function SoftMeshBackground({
  animated = false,
  ...props
}: SoftMeshBackgroundProps) {
  return (
    <BaseBackground {...props} animated={animated} recipe={softMeshRecipe} />
  );
}

export default SoftMeshBackground;
