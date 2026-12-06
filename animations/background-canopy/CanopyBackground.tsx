/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Uneven canopy light pools keep the lower onboarding copy quiet. */
export const canopyRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 68000, drift: 0.012 },
  layers: [
    {
      type: 'glow',
      x: 0.19,
      y: 0.13,
      radius: 0.24,
      color: 'accent',
      opacity: { light: 0.76, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.48,
      y: 0.07,
      radius: 0.2,
      color: 'accent-shift',
      hueShift: 34,
      opacity: { light: 0.48, dark: 0.56 },
    },
    {
      type: 'glow',
      x: 0.77,
      y: 0.18,
      radius: 0.23,
      color: 'accent-shift',
      hueShift: -28,
      opacity: { light: 0.67, dark: 0.72 },
    },
    {
      type: 'glow',
      x: 0.34,
      y: 0.31,
      radius: 0.16,
      color: 'accent-shift',
      hueShift: -42,
      opacity: { light: 0.42, dark: 0.5 },
    },
    {
      type: 'glow',
      x: 0.63,
      y: 0.28,
      radius: 0.14,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.64 },
    },
    {
      type: 'glow',
      x: 0.9,
      y: 0.37,
      radius: 0.12,
      color: 'accent-shift',
      hueShift: 26,
      opacity: { light: 0.34, dark: 0.42 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.045, dark: 0.055 } },
  ],
};

export type CanopyBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware dappled-light texture for outdoor onboarding screens. */
export function CanopyBackground(props: CanopyBackgroundProps) {
  return <BaseBackground {...props} recipe={canopyRecipe} />;
}

export default CanopyBackground;
