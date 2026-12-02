/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Cropped concentric arcs and a breathing accent glow frame a mobile sign-in. */
export const neonArcsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.52,
  motion: { periodMs: 30000, drift: 0.002 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: -0.02,
      radius: 0.88,
      color: 'accent',
      pulse: 0.12,
      opacity: { light: 0.98, dark: 0.98 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.025,
      radius: 0.74,
      color: 'accent-shift',
      hueShift: 52,
      pulse: 0.08,
      opacity: { light: 0.38, dark: 0.48 },
    },
    {
      type: 'rings',
      x: 0.5,
      y: 0.04,
      spacing: 42,
      count: 5,
      lineWidth: 2.8,
      opacity: { light: 0.76, dark: 0.78 },
    },
  ],
};

export type NeonArcsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware arc field for gaming, music, and event sign-in screens. */
export function NeonArcsBackground(props: NeonArcsBackgroundProps) {
  return <BaseBackground {...props} recipe={neonArcsRecipe} />;
}

export default NeonArcsBackground;
