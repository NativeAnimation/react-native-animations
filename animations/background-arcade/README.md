# Arcade Background

Arcade is a theme-aware neon scan-line background for React Native and Expo onboarding screens that recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-arcade
```

## Usage

```tsx
import { ArcadeBackground } from './background-arcade';

<ArcadeBackground style={{ flex: 1 }} />
```

For a Base onboarding block, pass `<ArcadeBackground />` as `background` and set `sheetTop={0.43}`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables subtle light drift and scan-line motion; Reduce Motion disables animation automatically. |
| `intensity` | `number` | `1` | Scales visual intensity from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root style, usually full-screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Contrasting accent hues and fine horizontal scan lines fill the upper half, while the lower 50% stays calm for onboarding copy and controls. The neon glows remain vivid in light mode as well as dark mode, and all colors follow the active Base theme.

## Customization

Edit `arcadeRecipe` to tune scan-line spacing, hue shifts, glow placement, and drift. No colors are baked into the recipe.

## Use it in a Base block

Use `background={<ArcadeBackground />}` on an onboarding block with `sheetTop={0.43}` so the artwork remains visible above the opaque sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
