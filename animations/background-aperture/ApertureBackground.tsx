/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Slow camera-aperture arcs frame a single upper-screen hero object. */
export const apertureRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 96000, drift: 0.001 },
  layers: [
    {
      type: 'grid',
      spacing: 22,
      lineWidth: 0.45,
      opacity: { light: 0.1, dark: 0.14 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.25,
      radius: 0.52,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.64 },
    },
    {
      type: 'rings',
      x: 0.5,
      y: 0.25,
      spacing: 36,
      count: 6,
      lineWidth: 1.6,
      arcSweep: 50,
      opacity: { light: 0.28, dark: 0.36 },
    },
    {
      type: 'rings',
      x: 0.5,
      y: 0.25,
      spacing: 54,
      count: 4,
      lineWidth: 0.9,
      arcSweep: 50,
      opacity: { light: 0.24, dark: 0.32 },
    },
  ],
};

export type ApertureBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware aperture diagram for camera and creator paywalls. */
export function ApertureBackground({
  animated = true,
  ...props
}: ApertureBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={apertureRecipe} animated={animated} />
  );
}

export default ApertureBackground;
