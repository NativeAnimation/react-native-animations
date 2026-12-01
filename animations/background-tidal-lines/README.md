# Tidal Lines Background

Tidal Lines is a slowly drifting wave-line background for React Native and Expo sign-in screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Tidal Lines for water, wellness, travel, and calm lifestyle apps. Three fine ribbons stay near the top with a tight gap, leaving the form area quiet and the status and home-indicator edges clear.

## Install

```bash
npx nativeanimation add background-tidal-lines
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { TidalLinesBackground } from './background-tidal-lines';

<BaseThemeProvider accent="tide" scheme="dark">
  <TidalLinesBackground style={{ flex: 1 }}>
    <SignInScreen />
  </TidalLinesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow ribbon drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales layer opacity from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Sign-in content rendered above the background. |

## Made for mobile

The three ribbons fade away before the lower form zone and avoid strong detail at the screen edges. The contrast test checks foreground text against the calm zone for all six Base accents in both schemes.

## Use it in a Base block

Pass `<TidalLinesBackground />` to `BaseSignInBlock` as `background` and set `sheetTop={0.55}` to reveal the ribbons above the opaque content sheet.

## Customization

Edit `tidalLinesRecipe` to tune ribbon spacing, thickness, drift, or per-scheme opacity. The theme supplies the ribbon color at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
