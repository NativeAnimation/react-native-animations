# Soft Mesh Background

Soft Mesh is a theme-aware gradient background for React Native and Expo paywall screens that recolors with your accent, supports light and dark mode, and stays static by default.

## When to use

Use Soft Mesh behind a membership offer, pricing card, and a single clear call to action. Two broad lights shape the upper screen, with a faint accent halo behind the action area that gives way to the calm-zone scrim.

## Install

```bash
npx nativeanimation add background-soft-mesh
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { SoftMeshBackground } from './background-soft-mesh';

<BaseThemeProvider accent="grove" scheme="light">
  <SoftMeshBackground style={{ flex: 1 }}>
    <MembershipPaywall />
  </SoftMeshBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | Enables slow drift when requested; Reduce Motion still keeps it static. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

Glow centers are intentionally broad and the lower screen is quiet under a theme-background scrim. Patterns fade at the top and bottom safe-area edges. The contrast test checks the foreground token at AA for all six Base accents in light and dark mode; Reduce Motion is respected by the shared engine.

## Customization

Edit `softMeshRecipe` to change the upper-left and upper-right glow positions or the restrained halo near the CTA. Hue shifts and light/dark opacity live in plain recipe data, while all source colors come from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
