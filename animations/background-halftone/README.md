# Halftone Background

Halftone is a static editorial texture background for React Native and Expo paywalls that recolors with the Base theme accent and supports light and dark modes.

## Install

```bash
npx nativeanimation add background-halftone
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { HalftoneBackground } from './background-halftone';

<BaseThemeProvider accent="tide" scheme="dark">
  <HalftoneBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </HalftoneBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow recipe motion; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales accent strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root view style, usually full screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Screen content rendered above the background. |

## Made for mobile

A focused print-dot field, subtle paper grain and warm upper-right glow frame a paywall hero while the lower half stays calm for plans and a call to action.

## Customization

Edit `halftoneRecipe` to tune dot spacing and focus, paper grain, or the shifted warm glow. The recipe is static and all color follows the active Base theme.

## Use it in a Base block

Pass `<HalftoneBackground />` to `base-plans-block` through its `background` prop and use `sheetTop={0.5}`. The opaque content sheet preserves readable copy and controls.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
