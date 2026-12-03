/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Fine horizontal ledger rules, a single margin and a soft illustration glow. */
export const ledgerLinesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 48000, drift: 0.001 },
  layers: [
    {
      type: 'stripes',
      angle: 1.5708,
      spacing: 24,
      width: 0.72,
      softness: 2.4,
      x: 0.5,
      y: 0.27,
      radius: 1.3,
      color: 'accent-shift',
      hueShift: -12,
      opacity: { light: 0.15, dark: 0.19 },
    },
    {
      type: 'stripes',
      angle: 0,
      spacing: 900,
      width: 1.1,
      softness: 3,
      x: 0.14,
      y: 0.24,
      radius: 1.3,
      color: 'accent',
      opacity: { light: 0.18, dark: 0.24 },
    },
    {
      type: 'glow',
      x: 0.56,
      y: 0.27,
      radius: 0.34,
      color: 'accent',
      opacity: { light: 0.45, dark: 0.54 },
    },
  ],
};

export type LedgerLinesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware ledger-paper background for mobile onboarding. */
export function LedgerLinesBackground(props: LedgerLinesBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={ledgerLinesRecipe} animated={false} />
  );
}

export default LedgerLinesBackground;
