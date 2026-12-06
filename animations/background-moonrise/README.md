# Moonrise Background

Moonrise is a nearly still night-sky atmosphere background for React Native and Expo splash screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Moonrise for sleep, meditation, night-journal, and alarm apps. A small off-center moon glow and sparse upper-sky stars frame a clean centered logo.

## Install

```bash
npx nativeanimation add background-moonrise
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { MoonriseBackground } from './background-moonrise';

<BaseThemeProvider accent="tide" scheme="dark">
  <MoonriseBackground style={{ flex: 1 }}>
    <SplashScreen />
  </MoonriseBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables extremely subtle star twinkle; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content rendered above the background. |

## Made for mobile

The moonlight sits above and to the right of a centered logo zone, with few dim stars restricted to the upper half. Its light palette keeps a pale dawn-sky tint instead of a blank white surface. The contrast test checks foreground text for all six Base accents in both schemes. Reduce Motion and `animated={false}` keep the scene nearly still.

## Customization

Edit the exported `moonriseRecipe` to reposition the moon glow, adjust its halo radius, or tune star density and twinkle. The theme supplies all colors at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
