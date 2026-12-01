# Prism Rays Background

Prism Rays is an animated light-beam background for React Native and Expo splash screens that recolors with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-prism-rays
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PrismRaysBackground } from './background-prism-rays';

<BaseThemeProvider accent="cove" scheme="dark">
  <PrismRaysBackground style={{ flex: 1 }}>
    <SplashScreen />
  </PrismRaysBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow beam rotation and pulse; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales beam opacity and movement from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Centered splash mark and loading content. |

## Made for mobile

Two feathered beam fans start behind the centered mark and soften with distance. Their slightly shifted hues add restrained prism color while the mark remains inside a calm, readable zone.

## Customization

Edit `prismRaysRecipe` to tune beam count, aperture, reach, width, rotation, pulse, and hue spread. The effect uses one full-screen Skia shader and theme-derived colors.
