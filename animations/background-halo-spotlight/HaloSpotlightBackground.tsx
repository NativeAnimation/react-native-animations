/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A focused, slowly breathing accent halo for a mobile paywall. */
export const haloSpotlightRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: 0.56,
  motion: { periodMs: 30000, drift: 0.012 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.3,
      radius: 0.44,
      color: 'accent',
      pulse: 0.28,
      opacity: { light: 0.82, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.3,
      radius: 0.26,
      color: 'accent',
      pulse: 0.28,
      opacity: { light: 0.6, dark: 0.56 },
    },
  ],
};

export type HaloSpotlightBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A theme-aware accent spotlight for paywalls, with a quiet lower copy area. */
export function HaloSpotlightBackground(props: HaloSpotlightBackgroundProps) {
  return <BaseBackground {...props} recipe={haloSpotlightRecipe} />;
}

export default HaloSpotlightBackground;
