/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Localized diagonal speed marks and corner color for fitness empty states. */
export const tempoRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.4, anchor: 'center' },
  layers: [
    {
      type: 'stripes',
      angle: 1.9199,
      spacing: 11,
      width: 0.9,
      softness: 1.8,
      x: 0.03,
      y: 0.07,
      radius: 0.24,
      color: 'accent',
      opacity: { light: 0.22, dark: 0.27 },
    },
    {
      type: 'stripes',
      angle: 1.9199,
      spacing: 11,
      width: 0.9,
      softness: 1.8,
      x: 0.97,
      y: 0.93,
      radius: 0.24,
      color: 'accent-shift',
      hueShift: -40,
      opacity: { light: 0.2, dark: 0.25 },
    },
    {
      type: 'glow',
      x: 0.04,
      y: 0.08,
      radius: 0.66,
      color: 'accent',
      opacity: { light: 0.92, dark: 0.72 },
    },
    {
      type: 'glow',
      x: 0.96,
      y: 0.92,
      radius: 0.66,
      color: 'accent-shift',
      hueShift: -40,
      opacity: { light: 0.86, dark: 0.68 },
    },
  ],
};

export type TempoBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware speed-stripe background for fitness empty states. */
export function TempoBackground(props: TempoBackgroundProps) {
  return <BaseBackground {...props} recipe={tempoRecipe} animated={false} />;
}

export default TempoBackground;
