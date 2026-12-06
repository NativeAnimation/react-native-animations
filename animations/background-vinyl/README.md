# Vinyl Background

Vinyl is a theme-aware close-cropped record background for React Native and Expo paywalls that recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-vinyl
```

## Usage

```tsx
import { VinylBackground } from './background-vinyl';

<VinylBackground style={{ flex: 1 }} />
```

For a Base plans block, pass `<VinylBackground />` as `background` and set `sheetTop={0.43}`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables the slow conic highlight; Reduce Motion disables animation automatically. |
| `intensity` | `number` | `1` | Scales visual intensity from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root style, usually full-screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

Fine neutral grooves and a slow accent highlight stay in the top half, leaving the lower 52% calm for plan details and actions. The recipe follows the Base theme in light and dark mode and passes the shared contrast matrix.

## Customization

Edit `vinylRecipe` to adjust the groove spacing, glow, or highlight rotation. Color always comes from the active theme.

## Use it in a Base block

Use `background={<VinylBackground />}` on a plans block with `sheetTop={0.43}` so the record artwork remains visible above the opaque sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
