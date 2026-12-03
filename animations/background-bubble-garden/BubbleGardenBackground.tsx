/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A playful cluster of softly rising accent bubbles above an open content zone. */
export const bubbleGardenRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 48000, drift: 0.045 },
  layers: [
    {
      type: 'glow',
      x: 0.14,
      y: 0.28,
      radius: 0.24,
      color: 'accent',
      hueShift: 0,
      pulse: 0.16,
      opacity: { light: 0.62, dark: 0.7 },
    },
    {
      type: 'glow',
      x: 0.37,
      y: 0.13,
      radius: 0.19,
      color: 'accent-shift',
      hueShift: 40,
      pulse: 0.12,
      opacity: { light: 0.56, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.62,
      y: 0.3,
      radius: 0.25,
      color: 'accent-shift',
      hueShift: -40,
      pulse: 0.14,
      opacity: { light: 0.6, dark: 0.7 },
    },
    {
      type: 'glow',
      x: 0.88,
      y: 0.12,
      radius: 0.18,
      color: 'accent',
      pulse: 0.12,
      opacity: { light: 0.56, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.24,
      y: 0.04,
      radius: 0.15,
      color: 'accent-shift',
      hueShift: -40,
      pulse: 0.1,
      opacity: { light: 0.52, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.76,
      y: 0.43,
      radius: 0.17,
      color: 'accent-shift',
      hueShift: 40,
      pulse: 0.12,
      opacity: { light: 0.54, dark: 0.64 },
    },
    {
      type: 'dots',
      spacing: 26,
      radius: 0.55,
      opacity: { light: 0.2, dark: 0.24 },
    },
  ],
};

export type BubbleGardenBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A gentle, theme-aware bubble garden for playful mobile onboarding. */
export function BubbleGardenBackground(props: BubbleGardenBackgroundProps) {
  return <BaseBackground {...props} recipe={bubbleGardenRecipe} />;
}

export default BubbleGardenBackground;
