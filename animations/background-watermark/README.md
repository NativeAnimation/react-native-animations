# Watermark Background

Watermark is a nearly still React Native and Expo splash background with subtle concentric paper filigree that recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-watermark
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { WatermarkBackground } from './background-watermark';

<BaseThemeProvider accent="cove" scheme="light">
  <WatermarkBackground style={{ flex: 1 }}>
    <SplashMark />
  </WatermarkBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables an almost imperceptible glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content drawn above the background. |

## Made for mobile

Low-contrast circular filigree and a broad, diffuse glow frame a centered logo. The compact center calm zone protects the mark and short title, while paper grain keeps the rest of the screen from feeling flat.

## Customization

Edit `watermarkRecipe` to tune ring spacing, glow radius, paper grain, or per-scheme opacity. Theme colors adapt to all Base accents in light and dark mode.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
