# Ink Bloom Background

Ink Bloom is a slow-breathing React Native and Expo splash background with layered ink color, faint paper-wicking rings, and light and dark mode support.

## Install

```bash
npx nativeanimation add background-ink-bloom
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { InkBloomBackground } from './background-ink-bloom';

<BaseThemeProvider accent="tide" scheme="dark">
  <InkBloomBackground style={{ flex: 1 }}>
    <SplashScreen />
  </InkBloomBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables the barely perceptible ambient breathing. |
| `intensity` | `number` | `1` | Scales ambient light from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content drawn above the background. |

## Made for mobile

Three overlapping blooms place color around the narrow centered calm zone, so the logo does not sit in a dark hole. Four fine neutral rings suggest water wicking through paper, while subtle grain keeps the surface tactile.

## Customization

The blooms follow the Base theme accent and light or dark scheme. Adjust `inkBloomRecipe` to tune the pigment centers, ring spacing, or gentle movement.
