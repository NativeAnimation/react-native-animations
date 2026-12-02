/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A quiet technical drafting grid with measurement arcs around a hero illustration. */
export const blueprintRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 48000, drift: 0.004 },
  layers: [
    {
      type: 'grid',
      spacing: 14,
      lineWidth: 0.55,
      opacity: { light: 0.18, dark: 0.23 },
    },
    {
      type: 'grid',
      spacing: 56,
      lineWidth: 0.8,
      opacity: { light: 0.09, dark: 0.13 },
    },
    {
      type: 'rings',
      x: 0.5,
      y: 0.27,
      spacing: 24,
      count: 3,
      lineWidth: 0.8,
      arcSweep: 286,
      fadeInCalmZone: true,
      calmRadius: 0.12,
      opacity: { light: 0.34, dark: 0.42 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.27,
      radius: 0.3,
      color: 'accent',
      opacity: { light: 0.42, dark: 0.52 },
    },
  ],
};

export type BlueprintBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware technical grid for onboarding screens. */
export function BlueprintBackground(props: BlueprintBackgroundProps) {
  return <BaseBackground {...props} recipe={blueprintRecipe} />;
}

export default BlueprintBackground;
