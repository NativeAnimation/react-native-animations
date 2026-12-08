/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Diagonal route arcs cross a quiet splash around the centered brand mark. */
export const flightpathRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.22, anchor: 'center' },
  motion: { periodMs: 68000, drift: 0.006 },
  layers: [
    {
      type: 'dots',
      spacing: 24,
      radius: 0.58,
      opacity: { light: 0.1, dark: 0.14 },
    },
    {
      type: 'rings',
      x: -0.3,
      y: 1.3,
      spacing: 1010,
      count: 1,
      lineWidth: 0.8,
      opacity: { light: 0.38, dark: 0.32 },
    },
    {
      type: 'rings',
      x: -0.3,
      y: 1.3,
      spacing: 850,
      count: 1,
      lineWidth: 0.75,
      opacity: { light: 0.34, dark: 0.29 },
    },
    {
      type: 'rings',
      x: -0.3,
      y: 1.3,
      spacing: 700,
      count: 1,
      lineWidth: 0.7,
      opacity: { light: 0.3, dark: 0.26 },
    },
    {
      type: 'rings',
      x: -0.3,
      y: 1.3,
      spacing: 600,
      count: 1,
      lineWidth: 0.65,
      opacity: { light: 0.27, dark: 0.23 },
    },
    {
      type: 'glow',
      x: 0.22,
      y: 0.25,
      radius: 0.34,
      color: 'accent',
      opacity: { light: 0.9, dark: 0.84 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.38,
      radius: 0.32,
      color: 'accent',
      opacity: { light: 0.88, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.8,
      y: 0.78,
      radius: 0.34,
      color: 'accent',
      opacity: { light: 0.88, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.2,
      y: 0.79,
      radius: 0.58,
      color: 'accent-shift',
      hueShift: 28,
      opacity: { light: 0.58, dark: 0.62 },
    },
  ],
};

export type FlightpathBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slowly drifting, theme-aware route map for travel and logistics splash screens. */
export function FlightpathBackground(props: FlightpathBackgroundProps) {
  return <BaseBackground {...props} recipe={flightpathRecipe} />;
}

export default FlightpathBackground;
