# Blush Background

Blush is a React Native and Expo paywall background for dating, wedding, gifting, and celebration apps; it recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-blush
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { BlushBackground } from './background-blush';

<BaseThemeProvider accent="bloom" scheme="light">
  <BlushBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </BlushBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables very slow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales the color and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root view style, usually full screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content drawn above the background. |

## Made for mobile

Two oversized accent clouds meet in the upper area and fade into a calm lower half for plan details and purchase actions. The fine grain is part of the shared renderer. The theme supplies the colors, and the contrast test checks the calm zone across every Base accent in both schemes.

## Customization

Edit `blushRecipe` to change the cloud size, placement, hue shift, or drift. Keep text and controls below the artwork or on an opaque surface.

## Use it in a Base block

Pass `<BlushBackground />` to `BasePlansBlock` as its `background` prop. Set `sheetTop` near `0.46` to show the cloud overlap above the opaque plan sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
