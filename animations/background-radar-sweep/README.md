# Radar Sweep Background

Radar Sweep is a slowly rotating technical background for React Native and Expo paywalls that recolors with the Base theme accent and supports light and dark modes.

## Install

```bash
npx nativeanimation add background-radar-sweep
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { RadarSweepBackground } from './background-radar-sweep';

<BaseThemeProvider accent="tide" scheme="dark">
  <RadarSweepBackground style={{ flex: 1 }}>
    <PaywallScreen />
  </RadarSweepBackground>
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

Fine concentric rings and a narrow feathered sweep focus attention on a small upper hero object, then fade before the calm lower half reserved for plans and actions.

## Customization

Edit `radarSweepRecipe` to tune ring spacing, sweep width and feathering, rotation speed, and the clear radius around the hero. All hues follow the Base theme accent.

## Use it in a Base block

Pass `<RadarSweepBackground />` to `base-plans-block` through its `background` prop and use `sheetTop={0.5}`. The opaque content sheet preserves readable copy and controls.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
