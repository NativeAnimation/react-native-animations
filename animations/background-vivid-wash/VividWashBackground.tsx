/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Two vivid corner lights blend into a still, centered empty-state canvas. */
export const vividWashRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.5, anchor: 'center' },
  layers: [
    {
      type: 'glow',
      x: 0.08,
      y: 0.12,
      radius: 0.72,
      color: 'accent-shift',
      hueShift: 0,
      opacity: { light: 1.0, dark: 0.94 },
    },
    {
      type: 'glow',
      x: 0.92,
      y: 0.88,
      radius: 0.72,
      color: 'accent-shift',
      hueShift: 52,
      opacity: { light: 0.98, dark: 0.92 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type VividWashBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware diagonal color wash for lively mobile empty states. */
export function VividWashBackground(props: VividWashBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={vividWashRecipe} animated={false} />
  );
}

export default VividWashBackground;
