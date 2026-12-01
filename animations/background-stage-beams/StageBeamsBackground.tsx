/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Two crossing light fans frame a hero object above a paywall sheet. */
export const stageBeamsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 48000, drift: 0.008 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.25,
      radius: 0.38,
      color: 'accent',
      opacity: { light: 0.38, dark: 0.46 },
    },
    {
      type: 'rays',
      x: 0.02,
      y: 0.035,
      spread: 1.32,
      count: 8,
      reach: 1.0,
      width: 0.12,
      angle: 2.3,
      color: 'accent',
      rotation: 0.035,
      pulse: 0.06,
      opacity: { light: 0.35, dark: 0.45 },
    },
    {
      type: 'rays',
      x: 0.98,
      y: 0.035,
      spread: 1.32,
      count: 8,
      reach: 1.0,
      width: 0.12,
      angle: -2.3,
      color: 'accent-shift',
      hueShift: 34,
      rotation: -0.035,
      pulse: 0.06,
      opacity: { light: 0.3, dark: 0.4 },
    },
  ],
};

export type StageBeamsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Slow, theme-aware crossing beams for entertainment and event paywalls. */
export function StageBeamsBackground(props: StageBeamsBackgroundProps) {
  return <BaseBackground {...props} recipe={stageBeamsRecipe} />;
}

export default StageBeamsBackground;
