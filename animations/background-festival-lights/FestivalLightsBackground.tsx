/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Saturated accent lights and sparse neutral sparkles for celebratory empty states. */
export const festivalLightsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: { height: 0.4, anchor: 'center' },
  motion: { periodMs: 22000, drift: 0.03 },
  layers: [
    {
      type: 'glow',
      x: 0.08,
      y: 0.13,
      radius: 0.42,
      color: 'accent',
      pulse: 0.16,
      opacity: { light: 0.94, dark: 0.84 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.09,
      radius: 0.4,
      color: 'accent-shift',
      hueShift: 42,
      pulse: 0.2,
      opacity: { light: 0.94, dark: 0.86 },
    },
    {
      type: 'glow',
      x: 0.98,
      y: 0.4,
      radius: 0.38,
      color: 'accent',
      pulse: 0.14,
      opacity: { light: 0.94, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.04,
      y: 0.58,
      radius: 0.37,
      color: 'accent-shift',
      hueShift: -38,
      pulse: 0.18,
      opacity: { light: 0.94, dark: 0.83 },
    },
    {
      type: 'glow',
      x: 0.18,
      y: 0.88,
      radius: 0.4,
      color: 'accent',
      pulse: 0.15,
      opacity: { light: 0.94, dark: 0.84 },
    },
    {
      type: 'glow',
      x: 0.88,
      y: 0.86,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 54,
      pulse: 0.17,
      opacity: { light: 0.94, dark: 0.86 },
    },
    {
      type: 'stars',
      density: 0.16,
      minRadius: 0.7,
      maxRadius: 1.4,
      twinkle: 0.12,
      y0: 0.04,
      y1: 0.96,
      color: 'accent',
      opacity: { light: 0.035, dark: 0.05 },
    },
  ],
};

export type FestivalLightsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slowly drifting, theme-aware light garland for mobile empty states. */
export function FestivalLightsBackground(props: FestivalLightsBackgroundProps) {
  return <BaseBackground {...props} recipe={festivalLightsRecipe} />;
}

export default FestivalLightsBackground;
