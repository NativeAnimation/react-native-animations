# Conic Burst Background

Conic Burst is a slowly rotating two-tone light fan for React Native and Expo paywall screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use it behind one hero object near the top of a paywall when a premium, gaming or creative app needs expressive directional light. The lower half stays calm for plans and purchase copy.

## Install

```bash
npx nativeanimation add background-conic-burst
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { ConicBurstBackground } from './background-conic-burst';

<BaseThemeProvider accent="bloom" scheme="dark">
  <ConicBurstBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </ConicBurstBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow fan rotation; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light strength and motion from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

The angular edges are feathered, the light falls off before the screen edges, and the lower calm zone protects plans and actions. Contrast is checked for all six Base accents in light and dark mode.

## Use it in a Base block

Pass `<ConicBurstBackground />` to `BasePlansBlock` through `background` and set `sheetTop={0.48}` so the hero light remains visible above the opaque sheet.

## Customization

Edit `conicBurstRecipe` to move the focal point, change the fan aperture and softness, adjust its radial reach, or shift the second color hue.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
