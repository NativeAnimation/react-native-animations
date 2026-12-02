# Mist Bloom Background

Mist Bloom is a slowly breathing React Native and Expo splash background that recolors with your theme accent and supports light and dark mode.

## When to use

Use this soft light bloom for wellness, calm lifestyle, or meditation apps. Several broad glows settle behind a centered logo and one short line without a hard spotlight edge.

## Install

```bash
npx nativeanimation add background-mist-bloom
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { MistBloomBackground } from './background-mist-bloom';

<BaseThemeProvider accent="grove" scheme="light">
  <MistBloomBackground style={{ flex: 1 }}>
    <SplashScreen />
  </MistBloomBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables a very slow glow breath; Reduce Motion disables animation automatically. |
| `intensity` | `number` | `1` | Scales glow strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content rendered above the background. |

## Made for mobile

Two broad, diffused accent blooms form a soft halo around the logo while the immediate center stays clear. The centered calm zone spans y = 0.40–0.60 for a mark and one short line. Theme colors adapt to all Base accents and both schemes, and the contrast test checks foreground text across the calm zone.

## Customization

Edit `mistBloomRecipe` to reposition the blooms, change their size, or tune the `+52°` hue shift. The palette comes from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
