# Blueprint Background

Blueprint is a nearly still technical grid background for React Native and Expo onboarding that recolors with the Base theme accent and supports light and dark modes.

## Install

```bash
npx nativeanimation add background-blueprint
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { BlueprintBackground } from './background-blueprint';

<BaseThemeProvider accent="tide" scheme="dark">
  <BlueprintBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </BlueprintBackground>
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

A fine drafting grid, faint major divisions and three measurement arcs frame an upper hero illustration. The lower half stays clear for onboarding copy and its action.

## Customization

Edit `blueprintRecipe` to tune the two grid scales, arc spacing and sweep, or the hero glow. Its long, low-amplitude drift keeps the technical composition almost still.

## Use it in a Base block

Pass `<BlueprintBackground />` to `base-onboarding-block` through its `background` prop and use `sheetTop={0.5}`. The opaque content sheet preserves readable copy and controls.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
