# Pulse Rings Background

Pulse Rings is a slowly animated, theme-recolored React Native and Expo splash background for health and fitness apps, with light and dark mode support.

## When to use

Use it for a focused app launch or session-start moment in a health, fitness, or breathing app. A centered logo or short brand line sits inside the calm zone while the partial rings turn slowly around it.

## Install

```bash
npx nativeanimation add background-pulse-rings
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PulseRingsBackground } from './background-pulse-rings';

<BaseThemeProvider accent="grove" scheme="dark">
  <PulseRingsBackground style={{ flex: 1 }}>
    <LaunchScreen />
  </PulseRingsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow arc rotation and glow breathing; Reduce Motion disables them automatically. |
| `intensity` | `number` | `1` | Scales the accent lighting from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content rendered above the background. |

## Made for mobile

The centered calm zone keeps a logo and one short line readable, with the artwork fading before the status bar and home indicator. The slow motion is suited to a brief launch screen and stops with Reduce Motion. Contrast is tested across all six Base accents and both schemes.

## Customization

Edit `pulseRingsRecipe` to change ring spacing, arc length, glow size, or pulse speed. The theme supplies the accent and adapts the background for light and dark mode.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
