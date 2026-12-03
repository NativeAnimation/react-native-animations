# Aperture Background

Aperture is a nearly still React Native and Expo paywall background with camera-aperture arcs around a hero object that recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-aperture
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { ApertureBackground } from './background-aperture';

<BaseThemeProvider accent="tide" scheme="dark">
  <ApertureBackground style={{ flex: 1 }}>
    <CreatorPlansScreen />
  </ApertureBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Slowly rotates the arc segments; Reduce Motion stops the motion. |
| `intensity` | `number` | `1` | Scales the accent glow and pattern from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

Five short, staggered arcs and a fine neutral grid frame one camera or creator-product hero near the top. A low accent glow adds depth behind the arcs, and the lower half stays calm for plans and the main action.

## Use it in a Base block

Pass `<ApertureBackground />` to `BasePlansBlock` through its `background` prop and set `sheetTop={0.52}`. The opaque sheet keeps plan names, pricing, and controls readable.

## Customization

Edit `apertureRecipe` to tune arc spacing, stroke weight, glow size, and rotation speed. The accent glow follows the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
