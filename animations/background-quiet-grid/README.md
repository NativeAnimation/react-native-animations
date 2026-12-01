# Quiet Grid Background

Quiet Grid is a theme-aware fine-grid background for React Native and Expo sign-in screens that fades beneath the form and recolors with your accent in light and dark mode.

## When to use

Use Quiet Grid behind sign-in fields and compact account actions. Its 22 pt lines add structure near the top, fade out before the lower form zone, and pair with one centered accent glow.

## Install

```bash
npx nativeanimation add background-quiet-grid
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { QuietGridBackground } from './background-quiet-grid';

<BaseThemeProvider accent="tide" scheme="dark">
  <QuietGridBackground style={{ flex: 1 }}>
    <SignInScreen />
  </QuietGridBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The line field fades away where form copy needs the calm zone, and the canvas leaves the status and home-indicator edges clear. A theme-background scrim protects foreground text; the contrast test checks all six Base accents in both schemes. System Reduce Motion disables the ambient drift.

## Customization

Edit `quietGridRecipe` to change the 22 pt spacing, line weight, glow placement, or per-scheme opacity. The grid is screen-sized and theme colored; there are no baked-in color values.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
